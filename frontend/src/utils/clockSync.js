// src/utils/clockSync.js
// PURPOSE: estimate the gap between this computer's clock and the server's clock.
//
// IDEA: ask the server for its time, measure how long the round trip took,
// and assume the answer is half that old.
// Start without it (assume zero gap). Add it when sync feels slightly off.

export function estimateClockOffset() {
  // TODO: start by returning 0
  return 0;
}
