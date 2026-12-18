# Build order
One step at a time. Move on only when the test passes.
Steps 1 to 3 need NO server at all.

## Step 1: Local player
Files: components/player/Player, Controls, SeekBar, VolumeSlider, NowPlaying,
       utils/formatTime
Done when: one song plays, pauses, seeks and changes volume, and the button
label is always right (even after the song ends).

## Step 2: Pages and routing
Files: App, main, pages/LobbyPage, pages/RoomPage
Done when: you can move between Lobby and Room by URL.

## Step 3: Make it look decent
Files: styles/
Done when: you would not be embarrassed to screenshot it.

## Step 4: Connect to the server
Files: services/socket, hooks/useSocket
Done when: the browser console shows connected / disconnected.

## Step 5: Create and join rooms
Files: pages/LobbyPage, context/RoomContext
Done when: tab A creates a room, tab B joins with the code, both see room state.

## Step 6: Audio follows the room
Files: hooks/useAudioSync, components/player/*
Done when: play, pause, seek in tab A change tab B.
Read docs/04-AUDIO-SYNC.md first.

## Step 7: Late join and reconnect
Done when: a refreshed tab lands on the right second.

## Step 8: Song list and queue
Files: services/api, components/queue/*

## Step 9: Chat and reactions
Files: components/chat/*, components/reactions/ReactionLayer

## Step 10: One activity
Files: components/activities/*
Pick ONE small thing first.

## Step 11: Electron (last)
See docs/05-LATER.md.
