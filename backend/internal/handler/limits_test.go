package handler_test

import (
	"bytes"
	"log"
	"net/http"
	"os"
	"strconv"
	"strings"
	"testing"
	"time"

	"github.com/florianmousseau/pokeragile/internal/room"
	"golang.org/x/net/websocket"
)

func TestWebSocket_OneSourceKeepsABoundedNumberOfConnections(t *testing.T) {
	srv, s := newTestServerWithStore(t)
	const bound = 300
	// Fewer per room than one connection queues: none is dropped for not reading.
	const perRoom = 10
	conns := make([]*websocket.Conn, 0, bound)
	for i := range bound {
		conns = append(conns, dial(t, srv, "room"+strconv.Itoa(i%(bound/perRoom)), "name=Bob"))
	}
	t.Cleanup(func() {
		for i := range bound / perRoom {
			s.Remove("room" + strconv.Itoa(i))
		}
	})
	if got := handshakeStatus(t, srv, "/rooms/room0/ws?name=Bob&ai=true"); got != http.StatusTooManyRequests {
		t.Fatalf("connection %d got %d, want 429", bound+1, got)
	}
	_ = conns[0].Close()
	deadline := time.Now().Add(5 * time.Second)
	for handshakeStatus(t, srv, "/rooms/room0/ws?name=Bob&ai=true") != http.StatusSwitchingProtocols {
		if time.Now().After(deadline) {
			t.Fatal("a closed connection did not free its place")
		}
		time.Sleep(10 * time.Millisecond)
	}
}

func TestWebSocket_OneSeatKeepsABoundedNumberOfConnections(t *testing.T) {
	srv := newTestServer(t)
	conn := dial(t, srv, "team42", "name=Alice")
	token := decodeWelcome(t, recv(t, conn)).Token
	for range room.MaxSeatConnections - 1 {
		recv(t, dial(t, srv, "team42", "name=Alice&token="+token))
	}
	if got := handshakeStatus(t, srv, "/rooms/team42/ws?name=Alice&ai=true&token="+token); got != http.StatusServiceUnavailable {
		t.Fatalf("a connection past the bound got %d, want 503", got)
	}
}

func TestWebSocket_RoomAddressIsBounded(t *testing.T) {
	srv, s := newTestServerWithStore(t)
	if got := handshakeStatus(t, srv, "/rooms/"+strings.Repeat("a", 65)+"/ws?name=Bob&ai=true"); got != http.StatusBadRequest {
		t.Fatalf("a long address got %d, want 400", got)
	}
	if n := s.Usage().ActiveRooms; n != 0 {
		t.Fatalf("%d rooms opened", n)
	}
	if got := handshakeStatus(t, srv, "/rooms/"+strings.Repeat("a", 64)+"/ws?name=Bob&ai=true"); got != http.StatusSwitchingProtocols {
		t.Fatalf("an address at the bound got %d, want 101", got)
	}
}

func TestWebSocket_UnknownActionIsLoggedOnOneShortLine(t *testing.T) {
	var logged bytes.Buffer
	log.SetOutput(&logged)
	t.Cleanup(func() { log.SetOutput(os.Stderr) })
	conn := dial(t, newTestServer(t), "team42", "name=Alice")
	send(t, conn, "a\nb"+strings.Repeat("x", 1000), "")
	send(t, conn, "ping", "")
	for msg := recv(t, conn); msg.Type != "pong"; msg = recv(t, conn) {
	}
	if got := logged.String(); strings.Count(got, "\n") != 1 || len(got) > 200 {
		t.Fatalf("logged %d bytes on %d lines", len(got), strings.Count(got, "\n"))
	}
}

// A browser hides the status of a refused handshake from the page: the reason
// has to travel as a message, or the page can only say it is reconnecting.
func TestWebSocket_APageIsToldTheRoomIsFull(t *testing.T) {
	srv, s := newTestServerWithStore(t)
	rm, err := s.GetOrCreate("team42", nil)
	if err != nil {
		t.Fatal(err)
	}
	for i := range room.MaxSeats {
		rm.Join("p"+strconv.Itoa(i), "Player", false)
	}
	conn := wsConnect(t, srv, "team42", "Zoe")
	if got := recv(t, conn).Type; got != "full" {
		t.Fatalf("the page of a refused person got %q, want full", got)
	}
	if n := s.Usage().ParticipantsJoined; n != 0 {
		t.Fatalf("a refused person counted as %d arrivals", n)
	}
	if got := handshakeStatus(t, srv, "/rooms/team42/ws?name=Zoe&ai=true"); got != http.StatusServiceUnavailable {
		t.Fatalf("a client that reads the status got %d, want 503", got)
	}
	rm.Leave("p0")
	if got := recv(t, wsConnect(t, srv, "team42", "Zoe")).Type; got != "welcome" {
		t.Fatalf("a freed seat gave %q, want welcome", got)
	}
}
