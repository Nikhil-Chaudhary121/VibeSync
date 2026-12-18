// src/services/roomStore.ts
// PURPOSE: the notebook. The ONLY place that holds live rooms.
//
// DATA: a collection of rooms, keyed by room code (a Map is a good fit).
//
// FUNCTIONS TO WRITE (small and boring on purpose):
//  - createRoom(first member) -> the new room
//  - getRoom(code) -> room or nothing
//  - findRoomBySocket(socketId) -> room or nothing
//  - addMember(code, member) -> success or a reason for failure
//  - removeMember(socketId) -> the affected room, if any
//  - updatePlayer(code, changes) -> the updated room
//  - deleteRoom(code)
//  - toPublicState(room) -> what apps receive, including the server's current time
//
// RULES:
//  - Handlers never touch the map directly. They call these functions.
//  - These functions know nothing about sockets. That makes them easy to test.
//
// LIMIT TO REMEMBER: rooms live in memory. A server restart erases them.

import type { Member, Room, PlayerState, PublicRoomState } from "../types/room";

// The notebook of live rooms, keyed by room code.
const rooms = new Map<string, Room>();

export function createRoom(first: Member): Room {
  throw new Error("TODO: createRoom");
}

export function getRoom(code: string): Room | undefined {
  throw new Error("TODO: getRoom");
}

export function findRoomBySocket(socketId: string): Room | undefined {
  throw new Error("TODO: findRoomBySocket");
}

export function addMember(code: string, member: Member): { ok: boolean; reason?: string } {
  throw new Error("TODO: addMember");
}

export function removeMember(socketId: string): Room | undefined {
  throw new Error("TODO: removeMember");
}

export function updatePlayer(code: string, changes: Partial<PlayerState>): Room | undefined {
  throw new Error("TODO: updatePlayer");
}

export function deleteRoom(code: string): void {
  // TODO
}

export function toPublicState(room: Room): PublicRoomState {
  throw new Error("TODO: toPublicState");
}
