"use strict";

import express from "express";
const router = express.Router();
import {
  audioToTextPost,
  audioToTextGet,
  azureTranscriptionPost,
} from "../controllers/audioToTextController";
import {
  audioToTextTranscriptionPostValidation,
  azureTranscriptionPostValidation,
} from "../../../helpers/audioToText";
import { userValidationChecking } from "../../../config/api_validation";

router.post(
  "/transcription",
  audioToTextTranscriptionPostValidation,
  userValidationChecking,
  audioToTextPost
);
router.get("/transcription", audioToTextGet);
router.post(
  "/azure-transcription",
  azureTranscriptionPostValidation,
  userValidationChecking,
  azureTranscriptionPost
);

export default router;
