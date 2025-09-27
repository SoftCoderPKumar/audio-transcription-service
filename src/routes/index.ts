"use strict";
/**
 * Single routing point for overall application
 * main files App routes
 */
import express from "express";
const router = express.Router();

import modules from "../modules";

router.use("/", modules);

export default router;
