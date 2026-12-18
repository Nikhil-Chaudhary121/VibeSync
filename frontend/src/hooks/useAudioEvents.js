// src/hooks/useAudioEvents.js
// PURPOSE: report what the audio element is doing to the UI.
//
// TRACKS: current time, duration, ended, loading.
// FROM: the audio element's events (timeupdate, loadedmetadata, ended, waiting...).
//
// IMPORTANT: this only READS. It tells the screen what the engine is doing,
// so SeekBar and the time labels can draw it. It never sends anything to the server.

export default function useAudioEvents(audioRef) {
  // TODO
  return { currentTime: 0, duration: 0, ended: false };
}
