// src/sockets/chatHandlers.ts
// PURPOSE: chat and floating reactions. Nothing is saved.
//
// chat:send
//  - Must be in a room. Trim the text. Refuse empty or very long text.
//  - Broadcast chat:message with sender name and the server's time.
//
// reaction:send
//  - Allow only a small set of emojis. Why? Think about what a bad actor could send.
//  - Broadcast reaction:show.

import type { Server, Socket } from "socket.io";

export function registerChatHandlers(io: Server, socket: Socket): void {
  // TODO: socket.on(...) for each event listed in the comments above
}
