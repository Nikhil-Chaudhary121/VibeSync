// src/services/socket.js
// PURPOSE: create the socket connection once and export it.
//
// STEPS:
// 1. Read the server address from the env variable VITE_SERVER_URL.
// 2. Create the client with socket.io-client.
// 3. Decide: connect immediately, or wait until the user presses a button?
// 4. Export the connection.
//
// THINK ABOUT: what happens when the server restarts? Look up how the
// client reconnects, and what you must do after a reconnect (rejoin the room).

import { io } from "socket.io-client";

const SERVER_URL = import.meta.env.VITE_SERVER_URL;

export function getSocket() {
  // TODO: create the connection once and return it
  return null;
}
