# Component map

App
 |- LoginPage            (later)
 |- LobbyPage            create room / join with code
 |- RoomPage
     |- RoomHeader       room code, partner online dot, leave button
     |- Player
     |   |- NowPlaying   title, cover
     |   |- SeekBar
     |   |- Controls     play/pause, next, previous
     |   |- VolumeSlider
     |- Queue            upcoming songs, song picker
     |- ChatPanel
     |   |- MessageBubble
     |   |- EmojiPicker
     |- ActivityPanel    one slot, games plug in here
     |- ReactionLayer    floating hearts over everything

## Rules
- A PAGE decides what is on screen. A COMPONENT does one job.
- Components in components/player/ never talk to the socket directly.
  They call functions that come from RoomContext.
- Only hooks and services know about sockets.
- A new game = a new folder in components/activities/. Nothing else changes.
