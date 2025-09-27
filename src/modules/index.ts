"use strict";
/**
 * This file is responsible for loading routing files inside each and every modules.
 * Use it to load other routing files
 */

import express, { Request, Response } from "express";
const router = express.Router();
import audioToTextRouter from "./audioToText/routes";

router.get("/", (req: Request, res: Response) => res.send("API is working!"));

router.use("/api/v1/audio-to-text", audioToTextRouter);

export default router;
