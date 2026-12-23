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

func TestAssign_TheHostMarksTheKeptStory(t *testing.T) {
	rm := estimatedRoom(t)
	commands["assign"](rm, "p1", "0,agent", room.AnyRound)
	if got := rm.Snapshot().Stories[0].Assignee; got != room.AssigneeAgent {
		t.Fatalf("got %q, want an agent", got)
	}
	commands["assign"](rm, "p1", "0,", room.AnyRound)
	if got := rm.Snapshot().Stories[0].Assignee; got != "" {
		t.Fatalf("the mark was not removed: %q", got)
	}
}

func TestAssign_DropsAGuestAndAMalformedPayload(t *testing.T) {
	rm := estimatedRoom(t)
	rm.Join("p2", "Bob", false)
	commands["assign"](rm, "p2", "0,agent", room.AnyRound)
	for _, payload := range []string{"", "0", "agent", "zero,agent", "0,robot", "1,agent", "0,agent,person"} {
		commands["assign"](rm, "p1", payload, room.AnyRound)
	}
	if got := rm.Snapshot().Stories[0].Assignee; got != "" {
		t.Fatalf("the story was assigned to %q", got)
	}
}
