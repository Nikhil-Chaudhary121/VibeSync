// src/types/room.ts
// PURPOSE: describe the shapes of your data in TypeScript, before writing logic.
//
// TYPES TO DEFINE:
// - Member: socket id, display name.
// - PlayerState: current song id (or null), isPlaying, position at last change,
//   server time of last change, volume.
// - Room: code, members (max 2), player state, queue, current activity (optional).
// - PublicRoomState: what you actually send to apps. It may leave out private
//   things like socket ids. Decide what an app really needs.
//
// TIP: write these first. When the shapes are right, most bugs disappear
// before they exist.

export interface Member {
  socketId: string;
  name: string;
}

export interface PlayerState {
  songId: string | null;
  isPlaying: boolean;
  positionAtChange: number; // seconds, at the moment of the last change
  changedAt: number;        // server time (ms) of the last change
  volume: number;           // 0 to 1
}

export interface Room {
  code: string;
  members: Member[];        // max 2
  player: PlayerState;
  queue: string[];          // song ids
  activity: unknown | null; // TODO: give this a real type when you build activities
}

// What apps receive. No socket ids.
export interface PublicRoomState {
  code: string;
  members: { name: string }[];
  player: PlayerState;
  queue: string[];
  activity: unknown | null;
  serverNow: number;        // server time (ms) when this was sent
}
