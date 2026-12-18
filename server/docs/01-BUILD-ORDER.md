# Build order
Do one step at a time. Move on only when its test passes.

## Step 1: Server starts
Files: `src/config/env.ts`, `src/index.ts`, `src/routes/health.routes.ts`
Done when: opening /health in the browser shows a small "ok" answer.

## Step 2: Sockets connect
Files: `src/sockets/index.ts`, `src/utils/logger.ts`
Done when: your terminal logs when a browser tab connects and disconnects.

## Step 3: Room store
Files: `src/types/room.ts`, `src/services/roomStore.ts`, `src/services/roomCode.ts`
Done when: you can create a room, find it by code, and delete it. Test the
store alone before connecting it to sockets.

## Step 4: Create and join rooms
Files: `src/sockets/roomHandlers.ts`
Done when: tab A creates a room, tab B joins with the code, and both
receive the room state.

## Step 5: Player sync
Files: `src/sockets/playerHandlers.ts`, `src/utils/time.ts`
Done when: play, pause and seek in tab A change tab B.

## Step 6: Late join and reconnect
Done when: a refreshed tab lands on the correct second.

## Step 7: Songs list
Files: `src/routes/songs.routes.ts`, `src/controllers/songs.controller.ts`
Done when: the app can fetch the list of songs and play one.

## Step 8: Chat and reactions
Files: `src/sockets/chatHandlers.ts`

## Step 9: One activity
Files: `src/sockets/activityHandlers.ts`
Pick one small thing first (shared emoji reactions or a this-or-that game).
