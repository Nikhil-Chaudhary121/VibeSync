// src/sockets/index.ts
// PURPOSE: runs every time someone connects. Registers all handlers on that
// one connection.
//
// STEPS:
// 1. Export a function that receives the Socket.io server.
// 2. Listen for 'connection'.
// 3. For each connected socket, call the register function from every handler
//    file (room, player, chat, activity).
// 4. Handle 'disconnect' (usually it belongs in roomHandlers).
//
// RULE: each handler file knows about ONE topic only.

import type { Server } from "socket.io";
import { registerRoomHandlers } from "./roomHandlers";
import { registerPlayerHandlers } from "./playerHandlers";
import { registerChatHandlers } from "./chatHandlers";
import { registerActivityHandlers } from "./activityHandlers";

export function registerSockets(io: Server): void {
  io.on("connection", (socket) => {
    registerRoomHandlers(io, socket);
    registerPlayerHandlers(io, socket);
    registerChatHandlers(io, socket);
    registerActivityHandlers(io, socket);
  });
}
