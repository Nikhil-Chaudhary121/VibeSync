# Audio sync

## The idea
The audio element is the ENGINE. The room state is the ORDERS.
useAudioSync's whole job: make the engine match the orders.

## What the server sends
- song id
- isPlaying
- position at the last change
- server time of the last change
- volume
- the server's current time (so you can estimate the gap between clocks)

## Where the position comes from
If playing: stored position + time passed since the last change.
If paused: stored position.
The app calculates this itself; the server does not send ticks.

## Things useAudioSync must handle
- Song changed -> load the new source
- isPlaying true -> play (the browser may block it until the user has clicked)
- isPlaying false -> pause
- Position far from where the audio really is -> jump (seek)
- Position only slightly off -> leave it alone. Why? Jumping constantly sounds terrible.
- Volume changed
- The user's own seek bar dragging should not fight the incoming state

## Traps
- ECHO LOOP: the audio element fires events (play, pause, seeked) when YOU
  change it from code. Those events must NOT be sent to the server as if a
  person clicked. Only real clicks send intents.
- AUTOPLAY BLOCK: browsers refuse sound until the user interacts. Add a
  "Join" / "Tap to start" button in RoomPage.
- First load: the audio may not be ready when state arrives. Wait for it.

## Think about
- How big can the drift be before you jump? (Try a few values and listen.)
