// src/config/env.ts
// PURPOSE: the only place that reads process.env.
//
// STEPS TO WRITE:
// 1. Load dotenv.
// 2. Read PORT and CLIENT_ORIGIN.
// 3. Give PORT a default and turn it into a number.
// 4. Export one tidy config object.
//
// RULE: no other file should touch process.env. If a value changes, you
// edit one file.

import dotenv from "dotenv";

dotenv.config();

export const config = {
  // TODO: read these from process.env (with a default for port)
  port: 4000,
  clientOrigin: "http://localhost:5173",
};
