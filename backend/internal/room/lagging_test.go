package room

import (
	"fmt"
	"testing"
	"time"
)

// Fifty people voting in the same instant put fifty states in every queue of
// sixteen: the whole team was cut off at once, seen live on 2026-12-23. A
// subscriber that lags keeps its connection and ends on the latest state.
func TestLaggingSubscriber_KeepsItsConnectionAndTheLatestState(t *testing.T) {
	r := New("crowd", nil)
	defer r.Stop()
	for i := range MaxSeats {
		r.Join(fmt.Sprint("p", i), "Player", false)
	}
	ch := r.Subscribe("lagging", "p0")
	for i := range MaxSeats {
		r.CastVote(fmt.Sprint("p", i), "5", AnyRound)
	}
	r.Show("p0", AnyRound)
	deadline := time.After(2 * time.Second)
	votes := 0
	for {
		select {
		case msg, open := <-ch:
			if !open {
				t.Fatal("a subscriber late by a few states was cut off")
			}
			if msg.Type == "vote" {
				votes++
			}
			if state, ok := msg.Payload.(Snapshot); ok && state.State == StateRevealed {
				if votes != 1 {
					t.Fatalf("got %d answers to its one vote, want 1", votes)
				}
				return
			}
		case <-deadline:
			t.Fatal("the latest state never arrived")
		}
	}
}

func TestKeepLatestState_DropsReplacedStatesAndKeepsTheOrder(t *testing.T) {
	message := func(kind string, n int) Message { return Message{Type: kind, Payload: n} }
	for _, tc := range []struct {
		name string
		next string
		want string
	}{
		{"a state replaces every queued one", stateMessage, "vote1 vote4 "},
		{"another message leaves the latest", "vote", "vote1 vote4 state5 "},
	} {
		t.Run(tc.name, func(t *testing.T) {
			ch := make(chan Message, 8)
			for i, kind := range []string{"state", "vote", "state", "state", "vote", "state"} {
				ch <- message(kind, i)
			}
			keepLatestState(ch, message(tc.next, 9))
			got := ""
			for len(ch) > 0 {
				m := <-ch
				got += fmt.Sprintf("%s%d ", m.Type, m.Payload)
			}
			if got != tc.want {
				t.Fatalf("queue holds %q, want %q", got, tc.want)
			}
		})
	}
}
