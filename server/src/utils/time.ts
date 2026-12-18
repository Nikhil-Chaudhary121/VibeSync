// src/utils/time.ts
// PURPOSE: the position math in one place.
//
// FUNCTION IDEAS:
//  - currentPosition(player state, now) ->
//      if playing: stored position + elapsed seconds since last change
//      if paused: stored position
//  - clamp a number between a minimum and maximum (for seek and volume)
//
// TIP: test this file alone with a few made-up numbers before using it anywhere.

import type { PlayerState } from "../types/room";

export function currentPosition(player: PlayerState, now: number): number {
  throw new Error("TODO: currentPosition");
}

export function clamp(value: number, min: number, max: number): number {
  throw new Error("TODO: clamp");
}
