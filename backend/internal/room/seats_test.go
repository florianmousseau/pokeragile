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
