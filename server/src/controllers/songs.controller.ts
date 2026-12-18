// src/controllers/songs.controller.ts
// PURPOSE: do the work for the songs routes.
//
// STEPS:
// 1. Read the file names inside public/songs/.
// 2. Keep only audio files (ignore README.md).
// 3. For each file, build an object: id, title (from the file name), url.
// 4. Send the list as JSON.
//
// THINK ABOUT:
// - Should the id be the file name? What if a file is renamed?
// - What should happen if the folder is empty or missing?

import type { Request, Response } from "express";

export function listSongs(req: Request, res: Response): void {
  // TODO
}
