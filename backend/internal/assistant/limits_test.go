package assistant

import (
	"io"
	"net"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	"github.com/florianmousseau/pokeragile/internal/pace"
	"github.com/florianmousseau/pokeragile/internal/store"
)

func TestHandler_BoundsTheRequestBody(t *testing.T) {
	srv := httptest.NewServer(Handler(store.New(), "test"))
	defer srv.Close()
	req, _ := http.NewRequest(http.MethodPost, srv.URL, strings.NewReader(strings.Repeat(" ", 300<<10)))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Accept", "application/json, text/event-stream")
	resp, err := srv.Client().Do(req)
	if err != nil {
		t.Fatal(err)
	}
	defer func() { _ = resp.Body.Close() }()
	if resp.StatusCode != http.StatusRequestEntityTooLarge {
		t.Fatalf("got %d, want 413", resp.StatusCode)
	}
}

func TestHandler_BoundsTheTimeABodyTakes(t *testing.T) {
	saved := bodyTimeout
	bodyTimeout = 50 * time.Millisecond
	t.Cleanup(func() { bodyTimeout = saved })
	srv := httptest.NewServer(Handler(store.New(), "test"))
	defer srv.Close()
	conn, err := net.Dial("tcp", strings.TrimPrefix(srv.URL, "http://"))
	if err != nil {
		t.Fatal(err)
	}
	defer func() { _ = conn.Close() }()
	if _, err := io.WriteString(conn, "POST / HTTP/1.1\r\nHost: test\r\nContent-Type: application/json\r\n"+
		"Accept: application/json, text/event-stream\r\nContent-Length: 100\r\n\r\n{"); err != nil {
		t.Fatal(err)
	}
	_ = conn.SetReadDeadline(time.Now().Add(5 * time.Second))
	if _, err := conn.Read(make([]byte, 1)); err != nil {
		t.Fatalf("no answer to a body that never ends: %v", err)
	}
}

func TestCalls_ArePacedPerRoom(t *testing.T) {
	s := store.New()
	for _, id := range []string{"team42", "team43"} {
		if _, err := s.GetOrCreate(id, nil); err != nil {
			t.Fatal(err)
		}
	}
	cs := connect(t, s)
	var joined joinOut
	call(t, cs, "join_room", map[string]any{"room": "team42", "name": "Claude"}, &joined)
	refused := false
	for range 20 * pace.Burst {
		if call(t, cs, "vote", map[string]any{"room": "team42", "seat": joined.Seat, "card": "5"}, nil).IsError {
			refused = true
			break
		}
	}
	if !refused {
		t.Fatal("no call was refused")
	}
	if call(t, cs, "join_room", map[string]any{"room": "team43", "name": "Claude"}, nil).IsError {
		t.Fatal("another room was refused")
	}
}
