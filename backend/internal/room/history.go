package room

import (
	"slices"
	"strings"
	"time"
)

// Restore replays the estimated stories a browser kept from an earlier life of
// this room address: the room itself lives in memory and forgets them. A story
// already in the list is left as it is, one whose card is not in the deck is
// dropped, and a measure that is not valid is dropped alone. Nothing is
// replayed once the list was cleared here, nor a story that joined before an
// emptying a browser remembered. It returns how many stories joined.
func (r *Room) Restore(initiatorID string, kept []Story) int {
	restored := 0
	r.mutate(func() {
		if r.mayAdd(initiatorID) != nil || r.cleared {
			return
		}
		for _, story := range kept {
			if r.restoreStory(story) {
				restored++
			}
		}
		if restored > 0 {
			r.logActivity(r.nameOf(initiatorID), "stories_added")
		}
	})
	return restored
}

// Forget takes the moment, in Unix milliseconds, a browser saw the list
// emptied in a former life of the room. The stories replayed here that joined
// before it go, and none of them is replayed again: a browser absent when the
// list was emptied kept them. Only a moment before this life is taken, so it
// cannot empty what the team added since.
func (r *Room) Forget(initiatorID string, clearedAt int64) {
	r.mutate(func() {
		if !r.allowed(initiatorID) || clearedAt <= r.clearedAt || clearedAt >= r.createdAt.UnixMilli() {
			return
		}
		r.clearedAt = clearedAt
		if r.dropStoriesBefore(clearedAt) {
			r.logActivity(r.nameOf(initiatorID), "stories_cleared")
		}
	})
}

// dropStoriesBefore removes the stories that joined at or before the moment
// and keeps the one on the table pointed at. Callers hold r.mu.
func (r *Room) dropStoriesBefore(moment int64) bool {
	current := r.currentStory
	kept := r.stories[:0]
	for i, story := range r.stories {
		switch {
		case story.At > moment:
			kept = append(kept, story)
		case i == r.currentStory:
			current = -1
		case i < r.currentStory:
			current--
		}
	}
	dropped := len(kept) < len(r.stories)
	r.stories = kept
	if current < 0 && r.currentStory >= 0 {
		r.newRound()
	}
	r.currentStory = current
	return dropped
}

// sameStory is true when two stories name the same item: the same ticket key,
// or the same title when neither came from a ticket. Two tickets may share a
// title and stay two stories.
func sameStory(a, b Story) bool {
	if a.Key != "" || b.Key != "" {
		return a.Key == b.Key
	}
	return a.Title == b.Title
}

// restoreStory appends one kept story when the list can take it. Callers hold r.mu.
func (r *Room) restoreStory(story Story) bool {
	title := cut(strings.TrimSpace(story.Title), MaxStoryLength)
	out := Story{Key: ticketKey(story.Key), URL: ticketURL(story.URL), Title: title, Estimate: story.Estimate, At: restoredAt(story.At)}
	switch {
	case title == "" || len(r.stories) >= MaxStories:
		return false
	case !slices.Contains(r.cards, story.Estimate):
		return false
	case r.clearedAt > 0 && out.At <= r.clearedAt:
		return false
	case slices.ContainsFunc(r.stories, func(s Story) bool { return sameStory(s, out) }):
		return false
	}
	if story.Actual != nil && story.Actual.valid() {
		actual := *story.Actual
		out.Actual = &actual
	}
	r.stories = append(r.stories, out)
	return true
}

// restoredAt is when a kept story joined, never later than now.
func restoredAt(at int64) int64 {
	return max(0, min(at, time.Now().UnixMilli()))
}
