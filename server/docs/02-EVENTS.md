# Events

Naming rule: `group:action`.

## App to server (intents). These are requests and can be refused.
| Event | Sends | Meaning |
|---|---|---|
| room:create | a display name | "Make me a room" |
| room:join | room code, display name | "Let me into this room" |
| room:leave | nothing | "I'm leaving" |
| player:play | nothing | "I want to play" |
| player:pause | nothing | "I want to pause" |
| player:seek | target time in seconds | "Jump to here" |
| player:volume | a number from 0 to 1 | "Change volume" |
| player:setSong | song id | "Switch to this song" |
| chat:send | text | "Send a message" |
| reaction:send | emoji | "Float this emoji" |
| activity:start | activity name | "Start this activity" |
| activity:move | activity data | "I made a move" |

## Server to apps (facts). Apps should trust these.
| Event | Sends | Meaning |
|---|---|---|
| room:state | the full room state | "Here is the truth right now" |
| room:error | a short message | "That request was refused, and why" |
| room:partnerJoined / room:partnerLeft | name | Presence updates |
| chat:message | sender, text, time | A new chat message |
| reaction:show | sender, emoji | Show a floating emoji |
| activity:state | activity data | Shared game state |

## Questions to answer before coding
1. Should every action send the full room state, or only what changed? (Start with full state: it is simpler and safer.)
2. Who is allowed to send player events? (Either person, but only if they are in that room.)
3. What should happen if someone sends player:play with no song set?
4. What if a third person tries to join a full room?
