# State and data flow

## Where each piece of state lives
| State | Lives in | Why |
|---|---|---|
| Room state (song, playing, position, volume, members) | RoomContext | Many components need it |
| Socket connection | services/socket + useSocket | Create it once |
| Making the audio element obey the room | useAudioSync | Keeps Player simple |
| Text you are typing in chat | ChatPanel itself | Nobody else cares |
| Is the emoji picker open | EmojiPicker itself | Nobody else cares |

## The loop (memorise this)
1. You click pause.
2. Controls calls a function from RoomContext, e.g. "requestPause".
3. That function emits the intent to the server.
4. The server updates the room and broadcasts room:state.
5. RoomContext receives it and updates its state.
6. useAudioSync notices the change and tells the audio element to pause.
7. Controls re-renders and shows the play icon.

## Questions to answer before coding
1. Why must step 6 come from the server's state and not from your click?
2. What should the screen show before the first room:state arrives?
3. What should happen to the UI if the socket disconnects?
