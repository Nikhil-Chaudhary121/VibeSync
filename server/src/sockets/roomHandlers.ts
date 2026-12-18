// src/sockets/roomHandlers.ts
// PURPOSE: creating, joining and leaving rooms.
//
// room:create
//  - Make a room with a new code. Put this socket inside it.
//  - Join the socket to a Socket.io room named after the code.
//  - Send room:state back.
//
// room:join
//  - Does the code exist? If not, send room:error.
//  - Is it already full (2 people)? If yes, room:error.
//  - Add the member, join the Socket.io room, then broadcast room:state to everyone.
//
// room:leave / disconnect
//  - Remove the member. Tell the partner.
//  - If the room is empty, decide when to delete it (see docs/03-ROOM-STATE.md).
//
// THINK ABOUT:
// - Can one socket be in two rooms at once? Should it?
// - What if the same person joins twice by accident?

import type { Server, Socket } from "socket.io";

export function registerRoomHandlers(io: Server, socket: Socket): void {
  // TODO: socket.on(...) for each event listed in the comments above
}
