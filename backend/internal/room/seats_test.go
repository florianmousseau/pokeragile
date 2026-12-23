package room

import (
	"strconv"
	"testing"
)

// Codex audit of 2026-12-21: a room holds at most MaxSeats seats, and a full
// room still gives a seat back to the token that holds it.
func TestAFullRoomAdmitsOnlyItsOwnSeats(t *testing.T) {
	r := New("seats", nil)
	for i := range MaxSeats {
		r.JoinSeat(Player{ID: "p" + strconv.Itoa(i), Name: "P", AI: true}, "t"+strconv.Itoa(i))
	}
	if r.Admits("") {
		t.Fatal("a full room admitted a new seat")
	}
	if !r.Admits("t7") {
		t.Fatal("a full room refused a seat it holds")
	}
}

func TestJoinSeat_NeverSeatsPastTheBound(t *testing.T) {
	r := New("seats", nil)
	defer r.Stop()
	for i := range MaxSeats + 5 {
		r.JoinSeat(Player{ID: "p" + strconv.Itoa(i), Name: "P"}, "")
	}
	if got := len(r.Snapshot().Players); got != MaxSeats {
		t.Fatalf("%d seats, want %d", got, MaxSeats)
	}
}

func TestVacant_OnlyAPersonConnectedHoldsTheRoom(t *testing.T) {
	r := New("seats", nil)
	defer r.Stop()
	r.JoinSeat(Player{ID: "ai", Name: "AI", AI: true}, "")
	if _, vacant := r.Vacant(); !vacant {
		t.Fatal("an assistant holds the room")
	}
	r.Join("p1", "Alice", false)
	if _, vacant := r.Vacant(); vacant {
		t.Fatal("a room with a person connected is vacant")
	}
	r.Disconnect("p1")
	if _, vacant := r.Vacant(); !vacant {
		t.Fatal("a room everyone left is not vacant")
	}
}
