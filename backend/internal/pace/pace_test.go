package pace

import (
	"testing"
	"time"
)

func TestCadence_AllowsABurstThenRefusesAFlood(t *testing.T) {
	now := time.Unix(0, 0)
	c := New(now)
	for i := range Burst {
		if !c.Allow(now) {
			t.Fatalf("command %d of the burst refused", i)
		}
	}
	if c.Allow(now) {
		t.Fatal("a command past the burst was allowed")
	}
}

func TestCadence_RefillsAtItsRate(t *testing.T) {
	now := time.Unix(0, 0)
	c := New(now)
	for range Burst {
		c.Allow(now)
	}
	now = now.Add(time.Second)
	for i := range PerSecond {
		if !c.Allow(now) {
			t.Fatalf("command %d after one second refused", i)
		}
	}
	if c.Allow(now) {
		t.Fatal("the bucket refilled past its rate")
	}
}
