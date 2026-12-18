// src/routes/health.routes.ts
// PURPOSE: a tiny route that proves the server is alive.
//
// STEPS:
// 1. Make an Express router.
// 2. Add a GET route that answers with a small status message.
// 3. Export the router.
//
// WHY BOTHER: hosting services ping a health route, and you will use it to
// check that the server really started.

import { Router } from "express";

const router = Router();

// TODO: add a GET route that answers with a small status message

export default router;
