// src/sockets/activityHandlers.ts
// PURPOSE: the plug-in slot for cute games and shared activities.
//
// START WITH ONE and keep it tiny. Ideas:
//  - Shared emoji reactions
//  - This-or-that: server sends a question, both answer, server reveals when both are done
//  - Song guess: one picks a song, the other guesses
//  - Shared drawing pad (harder)
//
// PATTERN:
//  - activity:start sets an activity in the room state
//  - activity:move validates the move, updates the state, broadcasts activity:state
//  - The server decides rules and results. Apps only display.
//
// THINK ABOUT:
// - Where does activity state live? (Inside the room in roomStore.)
// - What should happen if a player leaves during a game?

import type { Server, Socket } from "socket.io";

export function registerActivityHandlers(io: Server, socket: Socket): void {
  // TODO: socket.on(...) for each event listed in the comments above
}
