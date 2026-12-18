// src/hooks/useSocket.js
// PURPOSE: give components access to the ONE socket connection.
//
// STEPS:
// 1. Get the connection from services/socket.js.
// 2. Track whether it is connected (listen to connect and disconnect).
// 3. Return the socket and the connected flag.
//
// THINK ABOUT:
// - Why must there be only one connection, not one per component?

export default function useSocket() {
  // TODO
  return { socket: null, connected: false };
}
