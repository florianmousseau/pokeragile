package room

import (
	"errors"
	"slices"
	"testing"
)

// keptRoom holds a host, a guest and two stories, the first one estimated at 5.
func keptRoom(t *testing.T) *Room {
	t.Helper()
	r := New("team42", nil)
	t.Cleanup(r.Stop)
	r.Join("p1", "Alice", false)
	r.Join("p2", "Bob", false)
	r.AddStories("p1", "CSV export\nLogin")
	r.CastVote("p1", "5", AnyRound)
	r.Show("p1", AnyRound)
	r.Estimate("p1", "5", AnyRound)
	return r
}

func TestAssign_TheHostMarksAKeptStoryAndTheEstimateStays(t *testing.T) {
	r := keptRoom(t)
	for _, assignee := range []string{AssigneeAgent, AssigneePerson, ""} {
		if err := r.Assign("p1", 0, assignee); err != nil {
			t.Fatalf("assign %q: %v", assignee, err)
		}
		story := r.Snapshot().Stories[0]
		if story.Assignee != assignee || story.Estimate != "5" {
			t.Fatalf("after %q: assignee %q, estimate %q", assignee, story.Assignee, story.Estimate)
		}
	}
}

func TestAssign_AnyoneButTheHostIsRefused(t *testing.T) {
	r := keptRoom(t)
	r.JoinSeat(Player{ID: "ai", Name: "Claude", AI: true}, "token")
	for id, want := range map[string]error{"p2": ErrNotHost, "ai": ErrNotHost, "nobody": ErrNoSeat} {
		if err := r.Assign(id, 0, AssigneeAgent); !errors.Is(err, want) {
			t.Errorf("%s: got %v, want %v", id, err, want)
		}
	}
	if got := r.Snapshot().Stories[0].Assignee; got != "" {
		t.Fatalf("a refused seat assigned the story to %q", got)
	}
}

func TestAssign_RefusesAnUnknownValueAndAStoryNotKept(t *testing.T) {
	r := keptRoom(t)
	refusals := []struct {
		index    int
		assignee string
		want     error
	}{
		{0, "robot", ErrAssignee},
		{0, "Agent", ErrAssignee},
		{0, "https://example.com/repo", ErrAssignee},
		{1, AssigneeAgent, ErrNotAssigned},
		{2, AssigneeAgent, ErrNoStory},
		{-1, AssigneeAgent, ErrNoStory},
	}
	for _, c := range refusals {
		if err := r.Assign("p1", c.index, c.assignee); !errors.Is(err, c.want) {
			t.Errorf("story %d to %q: got %v, want %v", c.index, c.assignee, err, c.want)
		}
	}
	for i, story := range r.Snapshot().Stories {
		if story.Assignee != "" {
			t.Errorf("story %d was assigned to %q", i, story.Assignee)
		}
	}
}

func TestEstimate_DroppingTheEstimateDropsTheAssignee(t *testing.T) {
	r := keptRoom(t)
	_ = r.Assign("p1", 0, AssigneeAgent)
	r.Estimate("p1", "", AnyRound)
	if got := r.Snapshot().Stories[0].Assignee; got != "" {
		t.Fatalf("a story with no estimate is still assigned to %q", got)
	}
}

func TestRestore_BringsBackTheAssigneeWithTheEstimate(t *testing.T) {
	first := keptRoom(t)
	_ = first.Assign("p1", 0, AssigneeAgent)
	kept := first.Snapshot().Stories[:1]

	reopened := emptyRoom(t)
	if got := reopened.Restore("p1", kept); got != 1 {
		t.Fatalf("restored %d stories, want 1", got)
	}
	story := reopened.Snapshot().Stories[0]
	if story.Assignee != AssigneeAgent || story.Estimate != "5" {
		t.Fatalf("got %+v, want the estimate 5 assigned to an agent", story)
	}
}

func TestRestore_DropsAnUnknownAssigneeAloneAndWhatAssistantsDeclared(t *testing.T) {
	r := emptyRoom(t)
	r.Restore("p1", []Story{{Title: "CSV export", Estimate: "5", Assignee: "robot",
		Declared: []Declared{{Name: "Claude", Readiness: ReadinessReady}}}})
	stories := r.Snapshot().Stories
	if len(stories) != 1 || stories[0].Estimate != "5" {
		t.Fatalf("the story was not restored: %+v", stories)
	}
	if stories[0].Assignee != "" || stories[0].Declared != nil {
		t.Fatalf("a browser's word was taken: %+v", stories[0])
	}
}

// tableWithAssistant seats a host and an assistant around one story.
func tableWithAssistant(t *testing.T) *Room {
	t.Helper()
	r := New("team42", nil)
	t.Cleanup(r.Stop)
	r.Join("p1", "Alice", false)
	r.JoinSeat(Player{ID: "ai", Name: "Claude", AI: true}, "token")
	r.AddStories("p1", "CSV export")
	return r
}

func readinessOf(s Snapshot, id string) string {
	i := slices.IndexFunc(s.Players, func(p *Player) bool { return p.ID == id })
	return s.Players[i].Readiness
}

func TestCastBallot_AReadinessShowsAtTheRevealAndNotBefore(t *testing.T) {
	for _, readiness := range []string{ReadinessReady, ReadinessMissing} {
		r := tableWithAssistant(t)
		if err := r.CastBallot("ai", Ballot{Card: "5", Reason: "No test plan.", Readiness: readiness}); err != nil {
			t.Fatalf("%s: %v", readiness, err)
		}
		before := r.Snapshot()
		if got := readinessOf(before, "ai"); got != "" {
			t.Fatalf("%s shown before the reveal", got)
		}
		if before.Stories[0].Declared != nil {
			t.Fatalf("the story carries %+v before the reveal", before.Stories[0].Declared)
		}
		r.Show("p1", AnyRound)
		after := r.Snapshot()
		if got := readinessOf(after, "ai"); got != readiness {
			t.Fatalf("got %q at the reveal, want %q", got, readiness)
		}
		want := []Declared{{Name: "Claude", Readiness: readiness}}
		if !slices.Equal(after.Stories[0].Declared, want) {
			t.Fatalf("the story carries %+v, want %+v", after.Stories[0].Declared, want)
		}
	}
}

func TestCastBallot_AnUnknownReadinessRefusesTheVote(t *testing.T) {
	r := tableWithAssistant(t)
	for _, readiness := range []string{"maybe", "Ready", "rm -rf /", "https://example.com/repo"} {
		if err := r.CastBallot("ai", Ballot{Card: "5", Readiness: readiness}); !errors.Is(err, ErrReadiness) {
			t.Errorf("%q: got %v, want %v", readiness, err, ErrReadiness)
		}
	}
	r.Show("p1", AnyRound)
	if got := r.Snapshot().Results.Votes; len(got) != 0 {
		t.Fatalf("a refused vote was counted: %+v", got)
	}
}

func TestReadiness_ANewRoundClearsTheSeatAndTheStoryKeepsIt(t *testing.T) {
	r := tableWithAssistant(t)
	_ = r.CastBallot("ai", Ballot{Card: "5", Readiness: ReadinessMissing})
	r.Show("p1", AnyRound)
	r.Clear("p1", AnyRound)
	s := r.Snapshot()
	if got := readinessOf(s, "ai"); got != "" {
		t.Fatalf("the seat still declares %q in the new round", got)
	}
	if len(s.Stories[0].Declared) != 1 {
		t.Fatalf("the story lost what was declared: %+v", s.Stories[0].Declared)
	}
}

func TestReadiness_AWithdrawnVoteDeclaresNothing(t *testing.T) {
	r := tableWithAssistant(t)
	_ = r.CastBallot("ai", Ballot{Card: "5", Readiness: ReadinessReady})
	_ = r.CastBallot("ai", Ballot{})
	r.CastVote("p1", "3", AnyRound)
	r.Show("p1", AnyRound)
	if got := r.Snapshot().Stories[0].Declared; got != nil {
		t.Fatalf("a withdrawn vote still declares %+v", got)
	}
}

func TestReadiness_AnAssistantReadyNeverAssignsTheStory(t *testing.T) {
	r := tableWithAssistant(t)
	_ = r.CastBallot("ai", Ballot{Card: "5", Readiness: ReadinessReady})
	r.Show("p1", AnyRound)
	r.Estimate("p1", "5", AnyRound)
	if got := r.Snapshot().Stories[0].Assignee; got != "" {
		t.Fatalf("the story went to %q on the assistant's word", got)
	}
}
