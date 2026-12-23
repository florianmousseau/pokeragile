package room

import (
	"errors"
	"net/url"
	"slices"
	"strings"
	"unicode"
	"unicode/utf8"
)

// Story is one item the team estimates; Estimate is the card kept for it.
// Actual is what it cost once delivered, and LooksLike the card its measure
// is closest to among the other measured stories of the room. Key and URL
// name the ticket it came from in the team's tracker, when it came from one:
// the room only carries them, it never calls that address. Assignee is who
// the host said takes it, an agent or a person, and Declared what the
// assistants at the table said of it at its last reveal.
type Story struct {
	Key       string     `json:"key,omitempty"`
	URL       string     `json:"url,omitempty"`
	Title     string     `json:"title"`
	Estimate  string     `json:"estimate"`
	Actual    *Actual    `json:"actual,omitempty"`
	LooksLike string     `json:"looksLike,omitempty"`
	Assignee  string     `json:"assignee,omitempty"`
	Declared  []Declared `json:"declared,omitempty"`
}

// Bounds on the list a room holds in memory.
const (
	MaxStories     = 100
	MaxStoryLength = 200
	MaxKeyLength   = 40
	MaxURLLength   = 500
)

// StoriesAdded counts what one call did with the titles it was given: Added
// joined the list, Cut of them were shortened to MaxStoryLength, Blank were
// empty and Full found the list at MaxStories.
type StoriesAdded struct {
	Added int `json:"added"`
	Cut   int `json:"cut"`
	Blank int `json:"blank"`
	Full  int `json:"full"`
}

// ErrLocked refuses a round command from anyone but the host of a locked room.
var ErrLocked = errors.New("the host locked the room: ask the host to add the stories or unlock")

// AddStories appends one story per non-blank line of text, up to MaxStories,
// each cut to MaxStoryLength characters. The first story added to an empty
// list goes on the table.
func (r *Room) AddStories(initiatorID, text string) {
	_, _ = r.AddStoryTitles(initiatorID, strings.Split(text, "\n"))
}

// AddStoryTitles is AddStories for titles already split, and says what became
// of them or why the seat may not add any.
func (r *Room) AddStoryTitles(initiatorID string, titles []string) (StoriesAdded, error) {
	tickets := make([]Story, len(titles))
	for i, title := range titles {
		tickets[i] = Story{Title: title}
	}
	return r.appendStories(initiatorID, tickets, false)
}

// ImportStories appends stories that may name the ticket they come from. Only
// the key, the link and the title are read. A key or a link that is not
// acceptable is dropped alone, and a ticket whose key the list already holds
// is left out, so the same sprint imported twice adds nothing.
func (r *Room) ImportStories(initiatorID string, tickets []Story) (StoriesAdded, error) {
	return r.appendStories(initiatorID, tickets, true)
}

func (r *Room) appendStories(initiatorID string, tickets []Story, imported bool) (StoriesAdded, error) {
	var out StoriesAdded
	err := errRoomIsClosed
	r.mutate(func() {
		if err = r.mayAdd(initiatorID); err != nil {
			return
		}
		for _, ticket := range tickets {
			r.appendStory(ticket, &out)
		}
		if out.Added == 0 {
			return
		}
		r.importPending = r.importPending || imported
		// The first story added goes on the table: the ones before it, when a
		// history was replayed, are already estimated.
		if r.currentStory < 0 {
			r.currentStory = len(r.stories) - out.Added
			// A result revealed, or votes cast, before the story existed are not its estimate.
			if r.state == StateRevealed || r.anyVote() {
				r.newRound()
			}
		}
		r.logActivity(r.nameOf(initiatorID), "stories_added")
	})
	return out, err
}

// FirstImport reports, once in the life of a room, that it took tickets from
// an import: what the usage counters call a room opened by a tracker.
func (r *Room) FirstImport() bool {
	r.mu.Lock()
	defer r.mu.Unlock()
	first := r.importPending && !r.importCounted
	if first {
		r.importCounted = true
	}
	return first
}

// mayAdd is allowed with its reason. Callers hold r.mu.
func (r *Room) mayAdd(initiatorID string) error {
	switch {
	case !r.seated(initiatorID):
		return ErrNoSeat
	case !r.allowed(initiatorID):
		return ErrLocked
	}
	return nil
}

// appendStory adds one story, or counts why it did not. Callers hold r.mu.
func (r *Room) appendStory(ticket Story, out *StoriesAdded) {
	trimmed := strings.TrimSpace(ticket.Title)
	title := cut(trimmed, MaxStoryLength)
	key := ticketKey(ticket.Key)
	switch {
	case title == "":
		out.Blank++
	case r.holdsKey(key):
	case len(r.stories) >= MaxStories:
		out.Full++
	default:
		r.stories = append(r.stories, Story{Key: key, URL: ticketURL(ticket.URL), Title: title})
		out.Added++
		if title != trimmed {
			out.Cut++
		}
	}
}

// holdsKey is true when a story of the list carries this ticket key. Callers hold r.mu.
func (r *Room) holdsKey(key string) bool {
	return key != "" && slices.ContainsFunc(r.stories, func(s Story) bool { return s.Key == key })
}

// ticketKey is the key as the tracker shows it ("PROJ-12", "#34"), or nothing
// when it is too long or holds a space or a control character.
func ticketKey(raw string) string {
	key := strings.TrimSpace(raw)
	if utf8.RuneCountInString(key) > MaxKeyLength || strings.ContainsFunc(key, func(c rune) bool {
		return unicode.IsSpace(c) || unicode.IsControl(c)
	}) {
		return ""
	}
	return key
}

// ticketURL is the link to the ticket, or nothing unless it is a plain https
// address: every participant's page shows it as a link.
func ticketURL(raw string) string {
	link := strings.TrimSpace(raw)
	if link == "" || len(link) > MaxURLLength {
		return ""
	}
	u, err := url.Parse(link)
	if err != nil || u.Scheme != "https" || u.Host == "" || u.User != nil {
		return ""
	}
	return u.String()
}

// ClearStories empties the list.
func (r *Room) ClearStories(initiatorID string) {
	r.mutate(func() {
		if !r.allowed(initiatorID) || len(r.stories) == 0 {
			return
		}
		r.stories = nil
		r.currentStory = -1
		r.cleared = true
		r.logActivity(r.nameOf(initiatorID), "stories_cleared")
	})
}

// SelectStory puts a story on the table and starts a fresh round for it.
// round is the round the sender saw: a click from a screen that missed
// another story being put on the table is refused.
func (r *Room) SelectStory(initiatorID string, index, round int) {
	r.mutate(func() {
		if !r.allowed(initiatorID) || !r.current(round) || index < 0 || index >= len(r.stories) || index == r.currentStory {
			return
		}
		r.currentStory = index
		r.newRound()
		r.logActivity(r.nameOf(initiatorID), "story_selected", r.stories[index].Title)
	})
}

// Estimate keeps a card of the deck, or nothing, as the estimate of the story
// on the table. Only once the votes are revealed: the team decides on them.
// round is the round the sender saw: an estimate from a stale screen does not
// land on the story revealed since.
func (r *Room) Estimate(initiatorID, card string, round int) {
	r.mutate(func() {
		if !r.allowed(initiatorID) || !r.current(round) || r.currentStory < 0 || r.state != StateRevealed {
			return
		}
		if card != "" && !slices.Contains(r.cards, card) {
			return
		}
		r.stories[r.currentStory].Estimate = card
		if card == "" {
			// Only a kept story is assigned.
			r.stories[r.currentStory].Assignee = ""
		}
		r.logActivity(r.nameOf(initiatorID), "estimated", r.stories[r.currentStory].Title)
	})
}

// SetAutoReveal turns on or off the reveal that follows the last vote.
func (r *Room) SetAutoReveal(initiatorID string, on bool) {
	r.mutate(func() {
		if !r.allowed(initiatorID) || r.autoReveal == on {
			return
		}
		r.autoReveal = on
		if on && r.state == StateVoting && r.everyoneVoted() {
			r.reveal(r.nameOf(initiatorID))
		}
	})
}

// SetHideSimilar keeps, or no longer keeps, the delivered stories that look
// like the one on the table from who has not voted yet.
func (r *Room) SetHideSimilar(initiatorID string, on bool) {
	r.mutate(func() {
		if r.allowed(initiatorID) {
			r.hideSimilar = on
		}
	})
}

func cut(s string, n int) string {
	if utf8.RuneCountInString(s) <= n {
		return s
	}
	return string([]rune(s)[:n])
}
