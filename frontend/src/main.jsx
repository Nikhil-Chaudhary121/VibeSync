// src/main.jsx
// PURPOSE: the entry point. The browser starts here.
//
// STEPS:
// 1. Import React's createRoot and your App component.
// 2. Import the global styles (src/styles/global.css).
// 3. Render <App /> into the element with id "root" from index.html.
//
// KEEP IT TINY. No logic here.

import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles/global.css";

createRoot(document.getElementById("root")).render(<App />);
