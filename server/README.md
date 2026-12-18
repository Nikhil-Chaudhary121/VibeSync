# Music Room Server (TypeScript)

A tiny backend for two people listening to the same song together.
No login, no database in version 1. Live rooms are kept in memory.

## The one rule
**The server is the boss.** Apps send *intents* ("I want to pause").
The server updates the room and broadcasts the new *state*. Every app,
including the sender, obeys that state.

## Setup (you run these yourself)
1. `npm install express socket.io cors dotenv`
2. `npm install -D typescript tsx @types/node @types/express @types/cors`
3. Copy `.env.example` to `.env`
4. `npm run dev`

## Folder map
- `src/index.ts`        starts everything
- `src/config/`         reads environment variables
- `src/types/`          the shapes of your data and your events
- `src/routes/`         HTTP doors (health, song list)
- `src/controllers/`    what each HTTP route does
- `src/sockets/`        live doors (rooms, player, chat, activities)
- `src/services/`       the "notebook" of live rooms and small helpers
- `src/utils/`          tiny shared helpers
- `public/songs/`       your audio files
- `docs/`               guides: read them in order

## Read these in order
1. `docs/01-BUILD-ORDER.md`
2. `docs/02-EVENTS.md`
3. `docs/03-ROOM-STATE.md`
4. `docs/04-TESTING.md`
5. `docs/05-LATER.md`

## How to work
Open a file, read the comments, write the code yourself, test it,
then move on. If you get stuck, bring the exact error and what you
expected to happen.
