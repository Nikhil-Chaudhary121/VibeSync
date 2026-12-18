// src/sockets/playerHandlers.ts
// PURPOSE: play, pause, seek, volume and song changes. This is the heart.
//
// PATTERN FOR EVERY EVENT:
//  1. Find which room this socket is in. Not in a room? Refuse.
//  2. Check the data is sane (a number, in range).
//  3. Update the room in roomStore. Record the position AND the server time.
//  4. Broadcast the NEW full state to everybody in the room, including the sender.
//
// player:play    -> set isPlaying true. Save the position and time.
// player:pause   -> first calculate the real current position, store it, then set isPlaying false.
// player:seek    -> store the target position and the time.
// player:volume  -> store it. (Decide: shared for both, or only a suggestion?)
// player:setSong -> reset position to 0, set paused or playing (your call).
//
// THINK ABOUT:
// - Why does pause need to calculate the position first?
// - If both people act at once, which request does the server process first?
// - Why must the sender also wait for the broadcast instead of changing its own screen right away?

import type { Server, Socket } from "socket.io";

export function registerPlayerHandlers(io: Server, socket: Socket): void {
  // TODO: socket.on(...) for each event listed in the comments above
}
