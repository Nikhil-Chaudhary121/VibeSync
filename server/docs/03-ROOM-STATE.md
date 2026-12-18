# Room state

## What a room must remember
- code
- the people inside (max 2): socket id and display name
- current song id (or none)
- playing or paused
- position in seconds at the last change
- the server time of the last change
- volume
- queue (list of song ids)

## The trick: store position AND time
If the room is playing, the real position right now is:
  stored position + (now - time of last change)
If paused, the real position is just the stored position.

So the server never needs a running counter. When someone joins late,
send them the stored values plus the server's current time, and let
their app calculate the position.

## Why send the server's time?
Two computers' clocks are never exactly equal. Think about how an app
can estimate the gap between its own clock and the server's.
(Hint for later: measure the round trip of one message and halve it.)

## Rules to decide
- What happens to a room when both people leave? (Delete it? After how long?)
- What happens when one person's connection drops for 5 seconds?
- Can you tell a refresh apart from someone really leaving?
