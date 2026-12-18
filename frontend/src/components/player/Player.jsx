// src/components/player/Player.jsx
// PURPOSE: the container for all player pieces. Owns the <audio> element (use a ref).
//
// NOTES:
//  - Renders NowPlaying, SeekBar, Controls, VolumeSlider.
//  - Calls useAudioEvents to know current time and duration, and gives them to SeekBar.
//  - Calls nothing on the server itself: actions come from RoomContext.
//  - Think: why does Player own the audio element, rather than Controls?
//
// STYLES: put them beside this file (Player.css) or use your preferred approach.

export default function Player() {
  // TODO
  return <div>Player</div>;
}
