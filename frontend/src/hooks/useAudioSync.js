// src/hooks/useAudioSync.js
// PURPOSE: make the audio element match the room state. READ docs/04-AUDIO-SYNC.md FIRST.
//
// RECEIVES: a ref to the audio element, and the room state.
//
// REACTS TO CHANGES IN:
//  - song         -> load the new source
//  - isPlaying    -> play or pause
//  - position     -> jump only if far from the calculated position
//  - volume       -> set it
//
// MUST AVOID:
//  - sending intents when the change came from the server (echo loop)
//  - jumping constantly for tiny differences
//
// TIP: write a small helper that calculates the expected position right now
// from the stored position, the time of last change and the clock gap.

export default function useAudioSync(audioRef, room) {
  // TODO
}
