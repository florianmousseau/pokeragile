package handler

import (
	"testing"

	"github.com/florianmousseau/pokeragile/internal/room"
)

func estimatedRoom(t *testing.T) *room.Room {
	t.Helper()
	rm := room.New("team42", nil)
	t.Cleanup(rm.Stop)
	rm.Join("p1", "Alice", false)
	rm.AddStories("p1", "CSV export")
	rm.CastVote("p1", "3", room.AnyRound)
	rm.Show("p1", room.AnyRound)
	rm.Estimate("p1", "3", room.AnyRound)
	return rm
}

func TestMeasure_RecordsWhatTheStoryCost(t *testing.T) {
	rm := estimatedRoom(t)
	commands["measure"](rm, "p1", "0,4,120,30,0,0", room.AnyRound)
	got := rm.Snapshot().Stories[0].Actual
	if got == nil || *got != (room.Actual{Files: 4, Added: 120, Removed: 30}) {
		t.Fatalf("unexpected measure: %+v", got)
	}
}

func TestMeasure_DropsAMalformedPayload(t *testing.T) {
	rm := estimatedRoom(t)
	for _, payload := range []string{"", "0,4,120", "0,4,120,30,0,0,9", "0,four,120,30,0,0", "0,4,1.5,30,0,0", "1,4,120,30,0,0"} {
		commands["measure"](rm, "p1", payload, room.AnyRound)
	}
	if got := rm.Snapshot().Stories[0].Actual; got != nil {
		t.Fatalf("a malformed payload was recorded: %+v", got)
	}
}

func TestRestore_ReplaysTheLinesABrowserKept(t *testing.T) {
	rm := room.New("team42", nil)
	t.Cleanup(rm.Stop)
	rm.Join("p1", "Alice", false)
	payload := `{"title":"CSV export","estimate":"3","actual":{"files":4,"added":120,"removed":30,"tests":0,"minutes":0}}` + "\n" +
		`not a story` + "\n" +
		`{"title":"Login","estimate":"5"}`
	commands["restore"](rm, "p1", payload, room.AnyRound)
	stories := rm.Snapshot().Stories
	if len(stories) != 2 {
		t.Fatalf("got %d stories, want 2: %+v", len(stories), stories)
	}
	if got := stories[0].Actual; got == nil || *got != (room.Actual{Files: 4, Added: 120, Removed: 30}) {
		t.Fatalf("unexpected measure: %+v", got)
	}
	if stories[1].Title != "Login" || stories[1].Estimate != "5" {
		t.Fatalf("unexpected story: %+v", stories[1])
	}
}

func TestForget_TakesTheMomentABrowserRemembered(t *testing.T) {
	rm := room.New("team42", nil)
	t.Cleanup(rm.Stop)
	rm.Join("p1", "Alice", false)
	commands["restore"](rm, "p1", `{"title":"Old sprint","estimate":"3","at":1000}`, room.AnyRound)
	commands["forget"](rm, "p1", "not a moment", room.AnyRound)
	if got := len(rm.Snapshot().Stories); got != 1 {
		t.Fatalf("a malformed moment emptied the list: %d stories", got)
	}
	commands["forget"](rm, "p1", "2000", room.AnyRound)
	if snap := rm.Snapshot(); len(snap.Stories) != 0 || snap.ClearedAt != 2000 {
		t.Fatalf("the old story stayed: %+v", snap)
	}
}
