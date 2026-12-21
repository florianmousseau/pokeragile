package room

import (
	"errors"
	"strings"
	"testing"
)

func TestAddStories_OneStoryPerLineAndTheFirstOnTheTable(t *testing.T) {
	r := newTestRoom(nil)
	defer r.Stop()
	r.Join("p1", "Alice", false)
	r.AddStories("p1", "Login page\n\n  CSV export  \n")
	s := snap(r)
	if len(s.Stories) != 2 || s.Stories[1].Title != "CSV export" || s.Current != 0 {
		t.Fatalf("unexpected stories %+v current %d", s.Stories, s.Current)
	}
	r.AddStories("p1", "Search")
	if s := snap(r); len(s.Stories) != 3 || s.Current != 0 {
		t.Fatalf("appending moved the table: %+v current %d", s.Stories, s.Current)
	}
}

func TestAddStories_BoundsTheListAndTheTitles(t *testing.T) {
	r := newTestRoom(nil)
	defer r.Stop()
	r.Join("p1", "Alice", false)
	r.AddStories("p1", strings.Repeat("é", MaxStoryLength+20)+"\n"+strings.Repeat("x\n", MaxStories+5))
	s := snap(r)
	if len(s.Stories) != MaxStories {
		t.Fatalf("expected %d stories, got %d", MaxStories, len(s.Stories))
	}
	if n := len([]rune(s.Stories[0].Title)); n != MaxStoryLength {
		t.Fatalf("expected a title cut to %d runes, got %d", MaxStoryLength, n)
	}
}

func TestSelectStory_StartsAFreshRound(t *testing.T) {
	r := newTestRoom(nil)
	defer r.Stop()
	r.Join("p1", "Alice", false)
	r.AddStories("p1", "A\nB")
	r.CastVote("p1", "5", AnyRound)
	r.Show("p1", AnyRound)
	round := snap(r).Round
	r.SelectStory("p1", 1, AnyRound)
	s := snap(r)
	if s.Current != 1 || s.State != StateVoting || s.Round != round+1 || s.Results != nil {
		t.Fatalf("expected a fresh round on story 1, got %+v", s)
	}
	r.SelectStory("p1", 7, AnyRound)
	if snap(r).Current != 1 {
		t.Fatal("an index out of the list moved the table")
	}
}

func TestEstimate_KeepsACardOnlyAfterTheReveal(t *testing.T) {
	r := newTestRoom(nil)
	defer r.Stop()
	r.Join("p1", "Alice", false)
	r.AddStories("p1", "A")
	r.Estimate("p1", "5", AnyRound)
	if snap(r).Stories[0].Estimate != "" {
		t.Fatal("an estimate was kept before the reveal")
	}
	r.CastVote("p1", "5", AnyRound)
	r.Show("p1", AnyRound)
	r.Estimate("p1", "XL", AnyRound)
	if snap(r).Stories[0].Estimate != "" {
		t.Fatal("a card outside the deck was kept")
	}
	r.Estimate("p1", "8", AnyRound)
	if got := snap(r).Stories[0].Estimate; got != "8" {
		t.Fatalf("expected 8, got %q", got)
	}
}

func TestStories_LockedRoomKeepsThemToTheHost(t *testing.T) {
	r := newTestRoom(nil)
	defer r.Stop()
	r.Join("p1", "Alice", false)
	r.Join("p2", "Bob", false)
	r.SetLocked("p1", true)
	r.AddStories("p2", "A")
	if len(snap(r).Stories) != 0 {
		t.Fatal("a guest added stories to a locked room")
	}
	r.AddStories("p1", "A")
	r.ClearStories("p2")
	if len(snap(r).Stories) != 1 {
		t.Fatal("a guest cleared the list of a locked room")
	}
	r.ClearStories("p1")
	if s := snap(r); len(s.Stories) != 0 || s.Current != -1 {
		t.Fatalf("expected an empty list, got %+v", s)
	}
}

func TestAutoReveal_RevealsOnTheLastVote(t *testing.T) {
	r := newTestRoom(nil)
	defer r.Stop()
	r.Join("p1", "Alice", false)
	r.Join("p2", "Bob", false)
	r.Join("o1", "Olga", true)
	r.SetAutoReveal("p1", true)
	r.CastVote("p1", "3", AnyRound)
	if snap(r).State != StateVoting {
		t.Fatal("revealed before everyone voted")
	}
	r.CastVote("p2", "5", AnyRound)
	if s := snap(r); s.State != StateRevealed || s.Results == nil {
		t.Fatal("the last vote did not reveal")
	}
}

func TestAutoReveal_TurnedOnWhenAllHaveVotedRevealsAtOnce(t *testing.T) {
	r := newTestRoom(nil)
	defer r.Stop()
	r.Join("p1", "Alice", false)
	r.CastVote("p1", "3", AnyRound)
	r.SetAutoReveal("p1", true)
	if snap(r).State != StateRevealed {
		t.Fatal("expected an immediate reveal")
	}
}

func TestCastVoteWithReason_HiddenUntilTheRevealThenClearedByANewRound(t *testing.T) {
	r := newTestRoom(nil)
	defer r.Stop()
	r.JoinSeat(Player{ID: "bot", Name: "Claude", AI: true}, "")
	r.Join("p1", "Alice", false)
	if err := r.CastVoteWithReason("bot", "8", "  Migration and tests are missing.  ", AnyRound); err != nil {
		t.Fatal(err)
	}
	reasonOf := func() string {
		for _, p := range snap(r).Players {
			if p.ID == "bot" {
				return p.Reason
			}
		}
		return ""
	}
	if reasonOf() != "" {
		t.Fatal("the reason showed before the reveal")
	}
	r.Show("p1", AnyRound)
	if got := reasonOf(); got != "Migration and tests are missing." {
		t.Fatalf("unexpected reason after the reveal: %q", got)
	}
	r.Clear("p1", AnyRound)
	r.Show("p1", AnyRound)
	if reasonOf() != "" {
		t.Fatal("a new round kept the reason")
	}
}

func TestAddStoryTitles_CountsWhatBecameOfEachTitle(t *testing.T) {
	r := newTestRoom(nil)
	defer r.Stop()
	r.Join("p1", "Alice", false)
	got, err := r.AddStoryTitles("p1", []string{" a ", "  ", strings.Repeat("x", MaxStoryLength+1)})
	if err != nil || got != (StoriesAdded{Added: 2, Cut: 1, Blank: 1}) {
		t.Fatalf("got %+v, %v", got, err)
	}
}

func TestAddStoryTitles_SaysWhyASeatMayNot(t *testing.T) {
	r := newTestRoom(nil)
	defer r.Stop()
	r.Join("p1", "Alice", false)
	r.Join("p2", "Bob", false)
	if _, err := r.AddStoryTitles("ghost", []string{"a"}); !errors.Is(err, ErrNoSeat) {
		t.Fatalf("expected ErrNoSeat, got %v", err)
	}
	r.SetLocked("p1", true)
	if _, err := r.AddStoryTitles("p2", []string{"a"}); !errors.Is(err, ErrLocked) {
		t.Fatalf("expected ErrLocked, got %v", err)
	}
	if got, err := r.AddStoryTitles("p1", []string{"a"}); err != nil || got.Added != 1 {
		t.Fatalf("the host of a locked room could not add: %+v, %v", got, err)
	}
}

func TestAddStories_ARevealedRoundIsNotTheNewStorysResult(t *testing.T) {
	r := newTestRoom(nil)
	defer r.Stop()
	r.Join("p1", "Alice", false)
	r.CastVote("p1", "5", AnyRound)
	r.Show("p1", AnyRound)
	round := snap(r).Round
	r.AddStories("p1", "Login page")
	s := snap(r)
	if s.Current != 0 || s.State != StateVoting || s.Results != nil || s.Round != round+1 {
		t.Fatalf("the story went on the table with the old result: %+v", s)
	}
	r.Estimate("p1", "5", AnyRound)
	if snap(r).Stories[0].Estimate != "" {
		t.Fatal("the result of a round before the story became its estimate")
	}
}

func TestAutoReveal_RevealsWhenTheLastMissingVoterGoes(t *testing.T) {
	for name, gone := range map[string]func(r *Room){
		"leaves":   func(r *Room) { r.Leave("p2") },
		"kicked":   func(r *Room) { r.Kick("p1", "p2") },
		"observer": func(r *Room) { r.ToggleObserver("p2", "p2") },
	} {
		t.Run(name, func(t *testing.T) {
			r := newTestRoom(nil)
			defer r.Stop()
			r.Join("p1", "Alice", false)
			r.Join("p2", "Bob", false)
			r.SetAutoReveal("p1", true)
			r.CastVote("p1", "3", AnyRound)
			gone(r)
			if snap(r).State != StateRevealed {
				t.Fatal("the round still waits for a vote nobody owes")
			}
		})
	}
}

func TestEstimateAndSelect_RefuseARoundThatHasGone(t *testing.T) {
	r := newTestRoom(nil)
	defer r.Stop()
	r.Join("p1", "Alice", false)
	r.AddStories("p1", "A\nB\nC")
	stale := snap(r).Round
	r.SelectStory("p1", 1, stale)
	r.CastVote("p1", "5", AnyRound)
	r.Show("p1", AnyRound)
	r.Estimate("p1", "8", stale)
	if got := snap(r).Stories[1].Estimate; got != "" {
		t.Fatalf("an estimate from a screen that missed the round landed on story 1: %q", got)
	}
	r.SelectStory("p1", 2, stale)
	if snap(r).Current != 1 {
		t.Fatal("a select from a screen that missed the round moved the table")
	}
	r.Estimate("p1", "8", snap(r).Round)
	if got := snap(r).Stories[1].Estimate; got != "8" {
		t.Fatalf("expected 8 from the current round, got %q", got)
	}
}

func TestAddStories_TheFirstStoryDoesNotInheritVotesCastBeforeIt(t *testing.T) {
	r := newTestRoom(nil)
	defer r.Stop()
	r.Join("p1", "Alice", false)
	r.Join("p2", "Bob", false)
	r.CastVote("p1", "5", AnyRound)
	before := snap(r).Round
	r.AddStories("p1", "A")
	s := snap(r)
	if s.Round != before+1 || s.Current != 0 {
		t.Fatalf("expected a fresh round on the first story, got round %d (was %d), current %d", s.Round, before, s.Current)
	}
	r.mu.Lock()
	kept := r.anyVote()
	r.mu.Unlock()
	if kept {
		t.Fatal("a vote cast before the story existed was kept")
	}
}

func TestImportStories_KeepsTheKeyAndTheLinkOfEachTicket(t *testing.T) {
	r := newTestRoom(nil)
	defer r.Stop()
	r.Join("p1", "Alice", false)
	done, err := r.ImportStories("p1", []Story{
		{Key: " PAY-12 ", URL: "https://acme.atlassian.net/browse/PAY-12", Title: "Refund by card"},
		{Key: "#34", URL: "https://github.com/acme/shop/issues/34", Title: "Search", Estimate: "8"},
		{Title: "No ticket"},
	})
	if err != nil || done.Added != 3 {
		t.Fatalf("got %+v, %v", done, err)
	}
	s := snap(r)
	want := []Story{
		{Key: "PAY-12", URL: "https://acme.atlassian.net/browse/PAY-12", Title: "Refund by card"},
		{Key: "#34", URL: "https://github.com/acme/shop/issues/34", Title: "Search"},
		{Title: "No ticket"},
	}
	for i, w := range want {
		if got := s.Stories[i]; got.Key != w.Key || got.URL != w.URL || got.Title != w.Title || got.Estimate != "" {
			t.Errorf("story %d: got %+v, want %+v", i, got, w)
		}
	}
	if s.Current != 0 {
		t.Errorf("the first imported story is not on the table: current %d", s.Current)
	}
}

func TestImportStories_TheSameSprintTwiceAddsNothing(t *testing.T) {
	r := newTestRoom(nil)
	defer r.Stop()
	r.Join("p1", "Alice", false)
	sprint := []Story{{Key: "PAY-12", Title: "Refund by card"}, {Key: "PAY-13", Title: "Refund by transfer"}}
	_, _ = r.ImportStories("p1", sprint)
	done, _ := r.ImportStories("p1", append(sprint, Story{Key: "PAY-14", Title: "Receipt"}))
	if done.Added != 1 || len(snap(r).Stories) != 3 {
		t.Fatalf("a second import added %+v, list %+v", done, snap(r).Stories)
	}
}

func TestImportStories_DropsAKeyOrALinkTheRoomWillNotShow(t *testing.T) {
	r := newTestRoom(nil)
	defer r.Stop()
	r.Join("p1", "Alice", false)
	_, _ = r.ImportStories("p1", []Story{
		{Key: "A", URL: "javascript:alert(1)", Title: "script"},
		{Key: "B", URL: "http://acme.example/B", Title: "plain http"},
		{Key: "C", URL: "https://user:secret@acme.example/C", Title: "credentials"},
		{Key: "D", URL: "https:///no-host", Title: "no host"},
		{Key: "E", URL: "https://acme.example/" + strings.Repeat("x", MaxURLLength), Title: "too long"},
		{Key: "two words", URL: "https://acme.example/F", Title: "spaced key"},
		{Key: strings.Repeat("K", MaxKeyLength+1), Title: "long key"},
	})
	s := snap(r)
	if len(s.Stories) != 7 {
		t.Fatalf("a bad key or link must not drop the story: %+v", s.Stories)
	}
	for i, story := range s.Stories[:5] {
		if story.URL != "" {
			t.Errorf("story %d kept the link %q", i, story.URL)
		}
	}
	if s.Stories[5].Key != "" || s.Stories[5].URL != "https://acme.example/F" || s.Stories[6].Key != "" {
		t.Errorf("unexpected keys: %+v %+v", s.Stories[5], s.Stories[6])
	}
}

func TestImportStories_RefusedWithoutASeatOrInALockedRoom(t *testing.T) {
	r := newTestRoom(nil)
	defer r.Stop()
	r.Join("p1", "Alice", false)
	r.Join("p2", "Bob", false)
	if _, err := r.ImportStories("ghost", []Story{{Title: "x"}}); !errors.Is(err, ErrNoSeat) {
		t.Fatalf("expected ErrNoSeat, got %v", err)
	}
	r.SetLocked("p1", true)
	if _, err := r.ImportStories("p2", []Story{{Title: "x"}}); !errors.Is(err, ErrLocked) {
		t.Fatalf("expected ErrLocked, got %v", err)
	}
}
