"use strict";

import path from "path";
import {
  audioToTextTranscriptionGetResponse,
  audioToTextTranscriptionPostRequest,
  azureTranscriptionPostRequest,
} from "../../../interface/audioToText";
import { downloadAudioFile } from "../../../util/audioDownload";
import Audio from "../../models/audio";
import FormData from "form-data";
import fs from "fs";
import axios from "axios";
import Transcript from "../../models/transcript";

/**
 * This file is responsible for loading routing files inside each and every modules.
 * Use it to load other routing files
 */
export const audioToTextPostService = async (
  postData: audioToTextTranscriptionPostRequest
) => {
  try {
    const ext: string = path.extname(new URL(postData.audioUrl).pathname);

    const retries: number = 3;
    const delayMs: number = 2000;

    const filePath: string = path.resolve(
      __dirname,
      "../../../downloads",
      `temp_${Date.now()}${ext}`
    );
    await downloadAudioFile(postData.audioUrl, filePath, retries, delayMs);

    return filePath;
  } catch (error) {
    throw new Error((error as Error).message);
  }
};

export const addAudioRecord = async (
  postData: audioToTextTranscriptionPostRequest,
  transcription: string
) => {
  const audioDoc = await Audio.create({
    audioUrl: postData.audioUrl,
    transcription: transcription || "transcribed text",
    createdAt: new Date(),
  });

  // Convert Mongoose document to plain object and ensure _id is a string
  const audioObj = audioDoc.toObject();

  return { _id: audioObj._id.toString() };
};
export const addTranscriptionRecord = async (
  postData: azureTranscriptionPostRequest,
  transcription: string
) => {
  const transcriptDoc = await Transcript.create({
    audioUrl: postData.audioUrl,
    transcription: transcription || "transcribed text",
    source: "azure",
    createdAt: new Date(),
  });
  // Convert Mongoose document to plain object and ensure _id is a string
  const audioObj = transcriptDoc.toObject();

  return { _id: audioObj._id.toString() };
};

export const audioToTextGetService = async (
  response: audioToTextTranscriptionGetResponse
) => {
  try {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const transcriptions = await Audio.find({
      createdAt: { $gte: thirtyDaysAgo },
    }).sort({ createdAt: 1 });

    response.status = true;
    response.msg = "Transcriptions fetched successfully.";
    response.res = transcriptions.map((doc) => ({
      _id: doc._id.toString(),
      audioUrl: doc.audioUrl,
      transcription: doc.transcription,
      createdAt: doc.createdAt,
    }));
    return response;
  } catch (error) {
    throw new Error((error as Error).message);
  }
};

export const transcribeWithAzureRest = async (audioFile: string) => {
  const speechKey = process.env.AZURE_SPEECH_KEY;
  const speechRegion = process.env.AZURE_SPEECH_REGION;
  const endpoint = `https://${speechRegion}.api.cognitive.microsoft.com/speechtotext/transcriptions:transcribe?api-version=2024-11-15`;

  const form = new FormData();
  form.append("audio", fs.createReadStream(audioFile));
  form.append("definition", JSON.stringify({ locales: ["en-US"] }));

  const response = await axios.post(endpoint, form, {
    headers: {
      "Ocp-Apim-Subscription-Key": speechKey!,
      ...form.getHeaders(),
    },
    timeout: 60000, // 60s timeout
  });

  return response.data;
};
