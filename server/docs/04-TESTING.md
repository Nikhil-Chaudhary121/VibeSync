# Testing without a frontend

1. Health route: open it in the browser.
2. Socket test: use a small test page, or a socket testing tool such as
   Postman's WebSocket / Socket.IO support, to connect and send events.
3. Two-tab test: once your React app connects, open two tabs and act like
   two people.

## Things to try on purpose
- Join a room that does not exist
- Join a full room with a third tab
- Press play and pause in both tabs at the same moment
- Close a tab while the song is playing
- Restart the server while the apps are open
- Send a seek time that is negative or longer than the song

Write down what the server does each time. Each surprise is a rule you
still need to add.
