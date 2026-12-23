package handler

import (
	"context"
	"encoding/json"
	"errors"
	"io"
	"log"
	"net/http"
	"net/netip"
	"os"
	"strconv"
	"strings"
	"time"
	"unicode/utf8"

	"github.com/florianmousseau/pokeragile/internal/health"
	"github.com/florianmousseau/pokeragile/internal/pace"
	"github.com/florianmousseau/pokeragile/internal/room"
	"github.com/florianmousseau/pokeragile/internal/store"
	"github.com/google/uuid"
	"golang.org/x/net/websocket"
)

// New wires the routes. Probe answers /health; it runs on every call, so it
// is the probe's job to bound its own cost.
func New(s *store.Store, allowedOrigins []string, probe func(ctx context.Context) health.Report) http.Handler {
	allowed := make(map[string]bool, len(allowedOrigins))
	for _, o := range allowedOrigins {
		allowed[o] = true
	}
	mux := http.NewServeMux()
	admit := newAdmission(time.Now)
	live := newSockets()

	mux.HandleFunc("GET /health", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Cache-Control", "no-store")
		writeJSON(w, probe(r.Context()))
	})

	mux.HandleFunc("GET /qr", qrHandler(allowed))

	mux.HandleFunc("GET /stats", func(w http.ResponseWriter, r *http.Request) {
		writeJSON(w, s.Usage())
	})

	mux.HandleFunc("POST /rooms", func(w http.ResponseWriter, r *http.Request) {
		if !admit.allow(sourceOf(r)) {
			w.Header().Set("Retry-After", "600")
			http.Error(w, "too many rooms from this address", http.StatusTooManyRequests)
			return
		}
		var body struct {
			Cards []string `json:"cards"`
		}
		// An empty body opens a room with the default deck; an oversized one is
		// refused, since every room holds its deck in memory, and so is any
		// other unreadable body: {"cards":["XS",42]} decodes half a deck and
		// opened a room with a deck nobody asked for.
		// The size cap does not bound how long the body takes to arrive: a body
		// sent a byte a minute would hold the connection. A read deadline closes
		// it; a connection that cannot take one keeps the size cap alone.
		_ = http.NewResponseController(w).SetReadDeadline(time.Now().Add(createBodyTimeout))
		dec := json.NewDecoder(http.MaxBytesReader(w, r.Body, maxCreateBody))
		err := dec.Decode(&body)
		// One object and nothing after it: a trailing value or garbage is an
		// invalid body, and reading on keeps a large tail under the size cap.
		if err == nil {
			if extra := dec.Decode(&struct{}{}); !errors.Is(extra, io.EOF) {
				err = extra
				if err == nil {
					err = errors.New("trailing data")
				}
			}
		}
		if errors.Is(err, os.ErrDeadlineExceeded) {
			http.Error(w, "body too slow", http.StatusRequestTimeout)
			return
		}
		var tooLarge *http.MaxBytesError
		if errors.As(err, &tooLarge) {
			http.Error(w, "body too large", http.StatusRequestEntityTooLarge)
			return
		}
		if err != nil && !errors.Is(err, io.EOF) {
			http.Error(w, "invalid body", http.StatusBadRequest)
			return
		}
		if !deckFits(body.Cards) {
			http.Error(w, "invalid deck", http.StatusBadRequest)
			return
		}
		create := s.Create
		if isProbe(r) {
			create = s.CreateUncounted
		}
		id, err := create(body.Cards)
		if err != nil {
			http.Error(w, "too many rooms", http.StatusServiceUnavailable)
			return
		}
		writeJSON(w, map[string]string{"id": id})
	})

	mux.HandleFunc("GET /rooms/{id}/ws", func(w http.ResponseWriter, r *http.Request) {
		roomID := r.PathValue("id")
		if utf8.RuneCountInString(roomID) > maxRoomIDLength {
			http.Error(w, "room address too long", http.StatusBadRequest)
			return
		}
		playerName := strings.TrimSpace(r.URL.Query().Get("name"))
		observer := r.URL.Query().Get("observer") == "true"
		ai := r.URL.Query().Get("ai") == "true"
		token := r.URL.Query().Get("token")
		if playerName == "" {
			http.Error(w, "name required", http.StatusBadRequest)
			return
		}
		if utf8.RuneCountInString(playerName) > MaxNameLength {
			http.Error(w, "name too long", http.StatusBadRequest)
			return
		}
		// The room is opened once the handshake succeeded, never before: a
		// plain GET used to allocate a room and its goroutine for a day.
		// CORS does not cover a WebSocket: without this, any page could seat
		// its visitors' browsers in a room whose address it knows.
		// An assistant connects from no page at all, so it sends no Origin;
		// a browser always sends one. Such a seat is marked as an AI to all.
		origin := r.Header.Get("Origin")
		if !allowed[origin] && (origin != "" || !ai) {
			http.Error(w, "origin not allowed", http.StatusForbidden)
			return
		}
		source := sourceOf(r)
		if !live.enter(source) {
			http.Error(w, "too many connections from this address", http.StatusTooManyRequests)
			return
		}
		defer live.leave(source)
		if !s.CanHold(roomID) {
			http.Error(w, "too many rooms", http.StatusServiceUnavailable)
			return
		}
		// A room opened by its address is a creation like POST /rooms and
		// passes the same admission; joining a room that exists does not.
		if _, open := s.Get(roomID); !open && !isProbe(r) && !admit.allow(source) {
			w.Header().Set("Retry-After", "600")
			http.Error(w, "too many rooms from this address", http.StatusTooManyRequests)
			return
		}
		if rm, open := s.Get(roomID); open && !rm.Admits(token) {
			if origin == "" {
				http.Error(w, "room full", http.StatusServiceUnavailable)
				return
			}
			websocket.Server{Handshake: originAlreadyChecked, Handler: tellFull}.ServeHTTP(w, r)
			return
		}
		recordJoin := s.RecordJoin
		open := s.GetOrCreate
		if isProbe(r) {
			recordJoin = func() {
				// The probe's seat is not an arrival: nothing to count.
			}
			open = s.GetOrCreateUncounted
		}
		// The origin was judged above; the library's own check refuses a
		// missing one, which is exactly the assistant this route admits.
		websocket.Server{Handshake: originAlreadyChecked, Handler: func(conn *websocket.Conn) {
			conn.MaxPayloadBytes = maxFrameBytes
			rm, err := open(roomID, linkDeck(r.URL.Query().Get("cards")))
			if err != nil {
				_ = conn.Close() // full since the check above: nothing to hold
				return
			}
			handleWS(conn, rm, counters{join: recordJoin, imported: s.RecordImport}, arrival{name: playerName, observer: observer, ai: origin == "" && ai, token: token})
		}}.ServeHTTP(w, r)
	})

	return cors(allowed, mux)
}

// tellFull says to a page why it gets no seat, then lets the socket close: a
// browser never shows a page the status of a refused handshake, so the 51st
// person read "Reconnecting..." with no reason and no end.
func tellFull(conn *websocket.Conn) {
	_ = sendBounded(conn, room.Message{Type: "full"}) // a page already gone needs no reason
}

// linkDeck reads the deck a room address carries (?cards=1,2,3,5), used only
// when the room has to be opened again: a team's saved link keeps its deck
// past the 24 hours a room lives. An unusable deck gives the default one.
func linkDeck(raw string) []string {
	if raw == "" {
		return nil
	}
	cards := strings.Split(raw, ",")
	for i := range cards {
		cards[i] = strings.TrimSpace(cards[i])
	}
	if len(cards) < 2 || !deckFits(cards) {
		return nil
	}
	return cards
}

// originAlreadyChecked reads the Origin into config without refusing a
// missing one: the route has judged it before the upgrade.
func originAlreadyChecked(config *websocket.Config, req *http.Request) error {
	origin, err := websocket.Origin(config, req)
	config.Origin = origin
	return err
}

// MaxNameLength is the limit the join form announces with maxlength="30". A
// limit held only by the form is not one: a scripted client used to seat a
// 120-character name and have it broadcast to every participant. The form
// counts UTF-16 units, so anything it lets through is at most this many runes.
const MaxNameLength = 30

// IdleTimeout is how long a connection may stay silent. The page pings every
// 25 seconds and the server answers, so both ends see a dead link in time.
const IdleTimeout = 75 * time.Second

// writeTimeout bounds one write to a client. A client that stops reading
// without closing would otherwise hold its writer, its connection and its
// goroutine for good: closing its queue does not unblock a write in progress.
var writeTimeout = 10 * time.Second

// sendBounded writes one message, or fails once the client has not taken it
// within writeTimeout.
func sendBounded(conn *websocket.Conn, v any) error {
	if err := conn.SetWriteDeadline(time.Now().Add(writeTimeout)); err != nil {
		return err
	}
	return websocket.JSON.Send(conn, v)
}

// Bounds on what a client may make the server hold. A deck is a short list of
// short labels; nothing an honest client sends comes near these.
const (
	maxCreateBody = 8 << 10
	maxFrameBytes = 4 << 10
	maxCards      = 64
	maxCardLength = 16
	// maxRoomIDLength is what the QR code and the assistants accept too.
	maxRoomIDLength = 64
)

// deckFits also refuses what the home page form drops: a blank label is the
// vote-withdrawal command, so a deck of blanks opens a room nobody can vote in,
// and two equal labels cannot be told apart in the results.
func deckFits(cards []string) bool {
	if len(cards) > maxCards {
		return false
	}
	seen := make(map[string]bool, len(cards))
	for _, c := range cards {
		if utf8.RuneCountInString(c) > maxCardLength || strings.TrimSpace(c) == "" || seen[c] {
			return false
		}
		seen[c] = true
	}
	return true
}

// isProbe recognizes the server's own walk: it calls from this machine and
// never through the tunnel.
func isProbe(r *http.Request) bool {
	addr, err := netip.ParseAddrPort(r.RemoteAddr)
	return err == nil && addr.Addr().Unmap().IsLoopback() &&
		r.Header.Get(tunnelHeader) == "" && r.Header.Get(health.ProbeHeader) == "1"
}

// writeJSON answers with a JSON body. An empty 200 reads as no answer at all
// to a probe that parses what it gets, which is how the health route went
// unnoticed as broken while returning 200.
func writeJSON(w http.ResponseWriter, v any) {
	w.Header().Set("Content-Type", "application/json")
	if err := json.NewEncoder(w).Encode(v); err != nil {
		log.Printf("warn: encode response: %v", err)
	}
}

// arrival is what a connecting client asks for: a new seat under a name, or
// the seat its token opens if the room still holds it.
type arrival struct {
	name     string
	observer bool
	ai       bool
	token    string
}

// welcome gives the client what it needs to come back: its seat, the token
// that opens it, and the vote it holds, which every snapshot masks.
type welcome struct {
	ID    string `json:"id"`
	Token string `json:"token"`
	Vote  string `json:"vote"`
}

// counters are what a connection reports to the usage figures.
type counters struct {
	join     func()
	imported func()
}

func handleWS(conn *websocket.Conn, rm *room.Room, count counters, a arrival) {
	seat, resumed := rm.Rejoin(a.token)
	token := a.token
	if !resumed {
		seat = room.Player{ID: uuid.New().String(), Name: a.name, Observer: a.observer}
		token = uuid.New().String()
	}
	// The seat outlives this connection: closing it starts the grace, it
	// does not log a departure.
	defer rm.Disconnect(seat.ID)

	// Subscribe first, join second, and let the join broadcast be the initial
	// state. The client is registered before the room produces the message
	// that concerns it, so it gets that message once - not twice, and never
	// zero times. Sending a snapshot here on top of it would put the duplicate
	// back, deterministically this time.
	connID := uuid.New().String()
	ch := rm.Subscribe(connID, seat.ID)
	defer rm.Unsubscribe(connID)

	if err := sendBounded(conn, room.Message{Type: "welcome", Payload: welcome{ID: seat.ID, Token: token, Vote: seat.Vote}}); err != nil {
		return
	}

	if resumed {
		rm.Refresh()
	} else {
		// Counted before the arrival is broadcast, so a client holding the
		// state that shows it in the room can read /stats and find itself
		// counted. A seat taken back is not a new arrival.
		count.join()
		if !rm.JoinSeat(room.Player{ID: seat.ID, Name: a.name, Observer: a.observer, AI: a.ai}, token) {
			if !rm.Admits("") {
				tellFull(conn)
			}
			return
		}
	}

	go func() {
		for msg := range ch {
			if err := sendBounded(conn, msg); err != nil {
				break
			}
		}
		// The channel also closes when the room is stopped: closing the socket
		// ends the read loop below, and the client reconnects instead of
		// staying on a room that no longer answers.
		_ = conn.Close() // closing is the whole point; a second close changes nothing
	}()

	cadence := pace.New(time.Now())
	for {
		// A client that went silent (a network cut no TCP close announced)
		// is dropped, and its seat starts its grace like any departure.
		_ = conn.SetReadDeadline(time.Now().Add(IdleTimeout))
		var action struct {
			Type    string `json:"type"`
			Payload string `json:"payload"`
			// Round is the round the client saw; absent, it is room.AnyRound.
			Round int `json:"round"`
		}
		if err := websocket.JSON.Receive(conn, &action); err != nil {
			return
		}
		// Faster than any person: the socket closes, and an honest page that
		// somehow got here reconnects to the same seat.
		if !cadence.Allow(time.Now()) {
			log.Printf("warn: command rate exceeded, closing connection")
			return
		}
		if action.Type == "ping" {
			if err := sendBounded(conn, room.Message{Type: "pong"}); err != nil {
				return
			}
			continue
		}
		run, ok := commands[action.Type]
		if !ok {
			log.Printf("unknown action: %.40q", action.Type)
			continue
		}
		run(rm, seat.ID, action.Payload, action.Round)
		if action.Type == "importStories" && rm.FirstImport() {
			count.imported()
		}
	}
}

// command runs one client action on the room, for the seat that sent it.
type command func(rm *room.Room, seatID, payload string, round int)

var commands = map[string]command{
	"vote":           func(rm *room.Room, id, p string, round int) { rm.CastVote(id, p, round) },
	"show":           func(rm *room.Room, id, _ string, round int) { rm.Show(id, round) },
	"clear":          func(rm *room.Room, id, _ string, round int) { rm.Clear(id, round) },
	"kick":           func(rm *room.Room, id, p string, _ int) { rm.Kick(id, p) },
	"toggleObserver": func(rm *room.Room, id, p string, _ int) { rm.ToggleObserver(id, p) },
	"lock":           func(rm *room.Room, id, p string, _ int) { rm.SetLocked(id, p == "on") },
	"autoReveal":     func(rm *room.Room, id, p string, _ int) { rm.SetAutoReveal(id, p == "on") },
	"hideSimilar":    func(rm *room.Room, id, p string, _ int) { rm.SetHideSimilar(id, p == "on") },
	"addStories":     func(rm *room.Room, id, p string, _ int) { rm.AddStories(id, p) },
	"importStories":  importStories,
	"clearStories":   func(rm *room.Room, id, _ string, _ int) { rm.ClearStories(id) },
	"estimate":       func(rm *room.Room, id, p string, round int) { rm.Estimate(id, p, round) },
	"timer": func(rm *room.Room, id, p string, _ int) {
		if seconds, err := strconv.Atoi(p); err == nil {
			rm.StartTimer(id, seconds)
		}
	},
	"measure": measure,
	"assign":  assign,
	"restore": restore,
	"selectStory": func(rm *room.Room, id, p string, round int) {
		if index, err := strconv.Atoi(p); err == nil {
			rm.SelectStory(id, index, round)
		}
	},
}

// measure reads "index,files,added,removed,tests,minutes" and records what the
// story cost. Anything else is dropped, like any malformed command.
func measure(rm *room.Room, id, p string, _ int) {
	parts := strings.Split(p, ",")
	if len(parts) != 6 {
		return
	}
	var n [6]int
	for i, part := range parts {
		v, err := strconv.Atoi(part)
		if err != nil {
			return
		}
		n[i] = v
	}
	_ = rm.ReportActual(id, n[0], room.Actual{Files: n[1], Added: n[2], Removed: n[3], Tests: n[4], Minutes: n[5]})
}

// assign reads "index,assignee", the assignee being "agent", "person" or
// nothing, and marks the kept story. The room refuses anyone but the host.
func assign(rm *room.Room, id, p string, _ int) {
	position, assignee, found := strings.Cut(p, ",")
	index, err := strconv.Atoi(position)
	if !found || err != nil {
		return
	}
	_ = rm.Assign(id, index, assignee)
}

// importStories reads one ticket per line, each a JSON object with a title
// and, when it has them, the key and the link of the ticket. A line that is
// not one is dropped alone.
func importStories(rm *room.Room, id, p string, _ int) {
	_, _ = rm.ImportStories(id, storyLines(p))
}

// restore reads one kept story per line, each a JSON object shaped like a story
// of the state, and replays them. A line that is not one is dropped alone.
func restore(rm *room.Room, id, p string, _ int) {
	rm.Restore(id, storyLines(p))
}

func storyLines(p string) []room.Story {
	var stories []room.Story
	for line := range strings.SplitSeq(p, "\n") {
		var story room.Story
		if json.Unmarshal([]byte(line), &story) == nil {
			stories = append(stories, story)
		}
	}
	return stories
}

func cors(allowed map[string]bool, next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if origin := r.Header.Get("Origin"); allowed[origin] {
			w.Header().Set("Access-Control-Allow-Origin", origin)
		}
		w.Header().Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type")
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusNoContent)
			return
		}
		next.ServeHTTP(w, r)
	})
}

// createBodyTimeout bounds how long POST /rooms waits for its body.
var createBodyTimeout = 10 * time.Second

// NewServer serves h on addr with read limits: a client that trickles its
// headers, or keeps an idle connection, does not hold a connection for ever.
// No ReadTimeout: it would also cut the WebSocket connections after their
// upgrade; the room body has its own deadline.
func NewServer(addr string, h http.Handler) *http.Server {
	return &http.Server{
		Addr:              addr,
		Handler:           h,
		ReadHeaderTimeout: 10 * time.Second,
		IdleTimeout:       120 * time.Second,
	}
}
