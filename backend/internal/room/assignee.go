package room

import (
	"errors"
	"slices"
)

// Who a kept story goes to. The host decides; nothing derives it from what an
// assistant declared.
const (
	AssigneeAgent  = "agent"
	AssigneePerson = "person"
)

// What an assistant declares with its vote: it can take the story, or it
// lacks something, which the reason of its vote names.
const (
	ReadinessReady   = "ready"
	ReadinessMissing = "missing"
)

var (
	assignees   = []string{AssigneeAgent, AssigneePerson}
	readinesses = []string{ReadinessReady, ReadinessMissing}
)

// Why a story was not assigned, or a declaration not taken.
var (
	ErrNotHost     = errors.New("only the host says who takes a story")
	ErrAssignee    = errors.New(`assignee must be "agent", "person" or empty`)
	ErrReadiness   = errors.New(`readiness must be "ready" or "missing", or left out`)
	ErrNotAssigned = errors.New("only a story with a kept estimate is assigned")
)

// Declared is what one assistant said of a story at its reveal.
type Declared struct {
	Name      string `json:"name"`
	Readiness string `json:"readiness"`
}

// Assign marks the kept story at index as going to an agent, to a person, or
// to nobody named. The estimate does not move.
func (r *Room) Assign(initiatorID string, index int, assignee string) error {
	err := errRoomIsClosed
	r.mutate(func() {
		if err = r.mayAssign(initiatorID, index, assignee); err != nil {
			return
		}
		r.stories[index].Assignee = assignee
		r.logActivity(r.nameOf(initiatorID), "assigned", r.stories[index].Title)
	})
	return err
}

// mayAssign is allowed with its reason. Callers hold r.mu.
func (r *Room) mayAssign(initiatorID string, index int, assignee string) error {
	switch {
	case !r.seated(initiatorID):
		return ErrNoSeat
	case initiatorID != r.host:
		return ErrNotHost
	case assignee != "" && !slices.Contains(assignees, assignee):
		return ErrAssignee
	case index < 0 || index >= len(r.stories):
		return ErrNoStory
	case r.stories[index].Estimate == "":
		return ErrNotAssigned
	}
	return nil
}

// declarations lists what the assistants who voted declared, in seat order.
func declarations(cast []*Player) []Declared {
	var out []Declared
	for _, p := range cast {
		if p.Readiness != "" {
			out = append(out, Declared{Name: p.Name, Readiness: p.Readiness})
		}
	}
	return out
}
