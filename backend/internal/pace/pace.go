// Package pace bounds how fast commands reach a room. Every command rebuilds
// and broadcasts the whole room, so one scripted client in a full room could
// make the server send hundreds of thousands of messages a second.
package pace

import "time"

// A person clicks a few times a second at most and the page pings every 25
// seconds.
const (
	Burst     = 40
	PerSecond = 10
)

// Cadence is a token bucket. It holds no lock: its owner calls it from one
// goroutine, or under its own lock.
type Cadence struct {
	tokens float64
	last   time.Time
}

// New is a full bucket.
func New(now time.Time) *Cadence {
	return &Cadence{tokens: Burst, last: now}
}

// Allow spends one token, refilled at PerSecond up to Burst. It reports false
// once commands come faster than any person can send them.
func (c *Cadence) Allow(now time.Time) bool {
	c.tokens = min(Burst, c.tokens+now.Sub(c.last).Seconds()*PerSecond)
	c.last = now
	if c.tokens < 1 {
		return false
	}
	c.tokens--
	return true
}
