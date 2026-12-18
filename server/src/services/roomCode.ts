// src/services/roomCode.ts
// PURPOSE: make short invite codes people can type or read aloud.
//
// STEPS:
// 1. Pick a length (4 to 6 characters).
// 2. Use easy characters. Avoid ones that look alike (0 and O, 1 and I).
// 3. Generate a code, check it is not already in use, retry if it is.
//
// THINK ABOUT: how many codes are possible? Is that enough for your needs?

export function generateRoomCode(): string {
  throw new Error("TODO: generateRoomCode");
}
