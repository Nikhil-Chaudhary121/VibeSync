// src/App.jsx
// PURPOSE: the map of your app. Which URL shows which page.
//
// STEPS:
// 1. Set up the router (react-router-dom).
// 2. Routes:
//      /            -> LobbyPage
//      /room/:code  -> RoomPage
//      (later) /login -> LoginPage
// 3. Wrap RoomPage (or the whole app) with RoomProvider from context/RoomContext.
//
// THINK ABOUT:
// - Why does the room code belong in the URL?
// - What should happen if someone opens /room/ABCD directly?

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { RoomProvider } from "./context/RoomContext.jsx";
import LobbyPage from "./pages/LobbyPage.jsx";
import RoomPage from "./pages/RoomPage.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <RoomProvider>
        <Routes>
          <Route path="/" element={<LobbyPage />} />
          <Route path="/room/:code" element={<RoomPage />} />
        </Routes>
      </RoomProvider>
    </BrowserRouter>
  );
}
