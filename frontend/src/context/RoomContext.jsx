// src/context/RoomContext.jsx
// PURPOSE: the one place that holds the room state and the functions to change it.
//
// PROVIDES TO EVERYONE BELOW:
//  - room state: code, members, song, isPlaying, position, time of last change, volume, queue
//  - connection status: connected or not
//  - functions that send intents:
//      createRoom, joinRoom, leaveRoom,
//      play, pause, seek, setVolume, setSong,
//      sendMessage, sendReaction
//
// STEPS:
// 1. Create the context and a Provider component.
// 2. Inside the Provider, use useSocket to get the connection.
// 3. Listen for room:state, room:error, partner events. Update state when they arrive.
// 4. Clean up the listeners when the Provider goes away. Why does this matter?
// 5. Also export a small hook, e.g. useRoom(), so components read the context easily.
//
// RULE: functions here EMIT intents only. They never change local state directly.
// State changes only when the server answers.

import { createContext, useContext } from "react";

const RoomContext = createContext(null);

export function RoomProvider({ children }) {
  // TODO: room state, connection status, and the functions that send intents
  const value = {};
  return <RoomContext.Provider value={value}>{children}</RoomContext.Provider>;
}

export function useRoom() {
  return useContext(RoomContext);
}
