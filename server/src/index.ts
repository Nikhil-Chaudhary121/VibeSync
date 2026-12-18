// src/index.ts
// PURPOSE: the front door. It creates the web server and the socket server
// and starts listening. Keep it short. No room logic here.
//
// STEPS TO WRITE:
// 1. Load environment variables first (from config/env.ts).
// 2. Create the Express app.
// 3. Allow your React app to call it (CORS), using CLIENT_ORIGIN.
// 4. Add the routes (health, songs).
// 5. Serve the public/songs folder as static files so the browser can load audio.
// 6. Create ONE http server from the Express app.
// 7. Attach Socket.io to that same http server (same port).
// 8. Pass the Socket.io server to sockets/index.ts so handlers get registered.
// 9. Listen on PORT and log a friendly message.
//
// THINK ABOUT:
// - Why should Express and Socket.io share one port and one http server?
// - What happens if PORT is missing from .env?

import express from "express";
import http from "http";
import cors from "cors";
import { Server } from "socket.io";
import { config } from "./config/env";
import healthRoutes from "./routes/health.routes";
import songsRoutes from "./routes/songs.routes";
import { registerSockets } from "./sockets";

function main(): void {
  // TODO: follow the numbered steps in the comments above.
  // The imports above are what you will need. Remove any you end up not using.
}

main();
