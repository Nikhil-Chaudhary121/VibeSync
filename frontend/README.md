# Music Room Client (React + Vite)

The screen side of your couples' music room. It shows what the server says
and sends the server your intents. It never decides the truth itself.

## The one rule
Press pause -> send an INTENT ("player:pause") -> wait for the server's
`room:state` -> THEN the audio element obeys. Even your own screen waits.

## Setup (you run these yourself)
1. `npm install react react-dom react-router-dom socket.io-client`
2. `npm install -D vite @vitejs/plugin-react`
3. Copy `.env.example` to `.env`
4. `npm run dev`

## Folder map
- `src/pages/`        full screens (Lobby, Room, Login later)
- `src/components/`   small pieces, grouped by feature
- `src/context/`      RoomContext: the room state everybody reads
- `src/hooks/`        useSocket, useAudioSync, small helpers
- `src/services/`     socket connection and HTTP calls
- `src/utils/`        tiny helpers
- `src/styles/`       global styles and variables
- `docs/`             guides: read them in order

## Read these in order
1. `docs/01-BUILD-ORDER.md`
2. `docs/02-COMPONENT-MAP.md`
3. `docs/03-STATE-AND-DATA-FLOW.md`
4. `docs/04-AUDIO-SYNC.md`
5. `docs/05-LATER.md`

## How to work
Open a file, read the comments, write the code yourself, test it, move on.
When stuck, bring the exact error and what you expected.
