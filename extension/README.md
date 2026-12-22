# PokerAgile browser extension

Opens a [PokerAgile](https://pokeragile.com) room with the tickets of a Jira Cloud
board or a Linear team view, then writes the estimates the team kept back there. Chrome, Edge and
Firefox (Manifest V3, one code base, no build step). MIT, like the rest of the
repository.

## Use

1. On a Jira sprint board or backlog, or on a Linear cycle, backlog, active or
   all issues view of a team, click the extension, then
   "Open a room with N tickets". The room lists each ticket with its key and link.
2. Estimate with the team.
3. On the room, click the extension: it keeps the estimates of the room.
4. Back on that board, click the extension: it lists key and estimate, and
   writes them once you press "Write N estimates". A card that is not a number
   is left out.

## What it reads and writes

| Where | Request | Why |
| ----- | ------- | --- |
| Jira tab | `GET /rest/agile/1.0/board/{id}/sprint?state=active`, `/sprint/{id}/issue`, `/board/{id}/backlog`, `/board/{id}/issue` | key and title of the tickets to estimate |
| Jira tab | `GET /rest/agile/1.0/board/{id}/configuration`, `GET /rest/api/3/field` | the field that holds the points |
| Jira tab | `PUT /rest/api/3/issue/{key}` with the points field alone | after confirmation, one per ticket |
| Linear tab | `POST https://client-api.linear.app/graphql`, queries `issues` and `teams` | identifier and title of the open issues, the workspace, and whether the team estimates |
| Linear tab | the same address, mutation `issueUpdate` with `estimate` alone | after confirmation, one per issue |
| Room tab | the room's entry in the page's `localStorage` | key and estimate of each story |

Requests run inside the tab you clicked on, with the session already open
there. The extension asks for no site in advance (`activeTab`, `scripting`,
`storage`), holds no token, loads no remote script and calls no server of its
own. The tickets reach the room in the address fragment, which browsers do not
send.

Linear holds whole estimates and moves each one to the nearest value of the
team's scale. The extension says so before the write, then shows the value Linear
kept when it differs from the card. It reads and writes nothing when the session
answers for another workspace than the one on screen.

Jira and Linear have been tested against simulated answers, not yet on a live
workspace. The Linear queries were checked against its public schema on
2026-12-22; `client-api.linear.app` is the address its own web app uses, and
Linear documents it for no one else.

## Install from the archive

Download `pokeragile-extension-vX.Y.Z.zip` from the
[releases](https://github.com/florianmousseau/pokeragile/releases) and unzip it.

- Chrome, Edge: `chrome://extensions`, turn on developer mode, "Load unpacked",
  choose the folder.
- Firefox: `about:debugging#/runtime/this-firefox`, "Load Temporary Add-on",
  choose `manifest.json`.

## Tests

`frontend/src/extension.test.ts` (run by `npm test` in `frontend/`) plays the
whole round against a simulated Jira whose answers are the examples of the
official specification, kept in `test/jira-doc/`.
`frontend/src/extension-linear.test.ts` does the same for Linear.
