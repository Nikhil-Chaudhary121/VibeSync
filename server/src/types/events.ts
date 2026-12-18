// src/types/events.ts
// PURPOSE: give every socket event a type, so TypeScript warns you when you
// send the wrong data.
//
// STEPS:
// 1. Open docs/02-EVENTS.md.
// 2. Define one type for events the app sends to the server (intents).
// 3. Define one type for events the server sends to apps (facts).
// 4. Later, give these types to Socket.io so every handler is checked.
//
// TIP: read the Socket.io docs section on TypeScript and typed events.

import type { PublicRoomState } from "./room";

// Intents: app -> server
export interface ClientToServerEvents {
  "room:create": (name: string) => void;
  "room:join": (code: string, name: string) => void;
  "room:leave": () => void;
  "player:play": () => void;
  "player:pause": () => void;
  "player:seek": (seconds: number) => void;
  "player:volume": (volume: number) => void;
  "player:setSong": (songId: string) => void;
  "chat:send": (text: string) => void;
  "reaction:send": (emoji: string) => void;
  "activity:start": (name: string) => void;
  "activity:move": (data: unknown) => void;
}

// Facts: server -> apps
export interface ServerToClientEvents {
  "room:state": (state: PublicRoomState) => void;
  "room:error": (message: string) => void;
  "room:partnerJoined": (name: string) => void;
  "room:partnerLeft": (name: string) => void;
  "chat:message": (message: { sender: string; text: string; at: number }) => void;
  "reaction:show": (reaction: { sender: string; emoji: string }) => void;
  "activity:state": (data: unknown) => void;
}
