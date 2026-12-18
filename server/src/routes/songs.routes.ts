// src/routes/songs.routes.ts
// PURPOSE: the HTTP door for the song list.
//
// STEPS:
// 1. Make a router.
// 2. GET / calls the controller's list function.
// 3. Export the router.
// 4. In index.ts, mount it under a path like /api/songs.

import { Router } from "express";
import { listSongs } from "../controllers/songs.controller";

const router = Router();

// TODO: connect GET "/" to listSongs

export default router;
