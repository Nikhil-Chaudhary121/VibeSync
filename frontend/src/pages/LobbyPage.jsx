// src/pages/LobbyPage.jsx
// PURPOSE: the first screen. Create a room, or join one with a code.
//
// SHOWS: a name input, a "Create room" button, a code input, a "Join" button.
//
// FLOW:
// - Create: send room:create, wait for room:state, then go to /room/<code>.
// - Join: send room:join with the code, wait for room:state, then go to the room.
// - On room:error, show the message (wrong code, room full).
//
// THINK ABOUT:
// - Disable the buttons until the socket is connected. Why?
// - Should the code input fix typos (spaces, lowercase)?

export default function LobbyPage() {
  // TODO
  return <div>LobbyPage</div>;
}
