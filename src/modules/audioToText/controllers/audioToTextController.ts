"use strict";
import { CONSTANT } from "../../../config/constant";
import { Request, Response } from "express";
import {
  audioToTextPostService,
  audioToTextGetService,
  transcribeWithAzureRest,
  addAudioRecord,
  addTranscriptionRecord,
} from "../services/audioToTextServices";
import {
  audioToTextTranscriptionPostRequest,
  audioToTextTranscriptionPostResponse,
  audioToTextTranscriptionGetResponse,
  azureTranscriptionPostResponse,
  azureTranscriptionPostRequest,
} from "../../../interface/audioToText";

/**
 * Download audio file from given URL and save it to local directory.
 * @param {Request} req - Express request object.
 * @param {Response} res - Express response object.
 * @returns {Promise<void>} - Returns a promise that resolves when the audio file has been downloaded successfully.
 * @throws {Error} - Throws an error if there is a problem with downloading the audio file.
 */
export const audioToTextPost = async (req: Request, res: Response) => {
  let response: audioToTextTranscriptionPostResponse = {
    status: false,
    msg: "Something went wrong.",
    res: null,
  };
  try {
    const postData: audioToTextTranscriptionPostRequest = req.body;
    await audioToTextPostService(postData); // Call the service function
    const { _id } = await addAudioRecord(postData, ""); // Call the service function()
    response.status = true;
    response.msg = "Audio file downloaded successfully.";
    response.res = { _id };
    $jsonResponse(res, response, CONSTANT.RESPONSE_CREATED);
  } catch (error) {
    response.msg = (error as Error).message;
    $jsonResponse(res, response, CONSTANT.RESPONSE_SERVER_ERROR);
  }
};

export const azureTranscriptionPost = async (req: Request, res: Response) => {
  let response: azureTranscriptionPostResponse = {
    status: false,
    msg: "Something went wrong.",
    res: null,
  };
  try {
    const postData: azureTranscriptionPostRequest = req.body;
    const filePath = await audioToTextPostService(postData); // Call the service function

    // 2. Transcribe with Azure
    let transcription = "[mock transcription]";
    const speechKey = process.env.AZURE_SPEECH_KEY;
    const speechRegion = process.env.AZURE_SPEECH_REGION;
    // If we have speechKey and speechRegion
    // Then we can transcribe
    if (speechKey && speechRegion) {
      const result = await transcribeWithAzureRest(filePath);
      transcription = result.combinedPhrases?.[0]?.text ?? "[no text]";
    }

    const { _id } = await addTranscriptionRecord(postData, transcription);
    response.status = true;
    response.msg = "Audio file downloaded successfully.";
    response.res = { _id };
    $jsonResponse(res, response, CONSTANT.RESPONSE_CREATED);
  } catch (error) {
    response.msg = (error as Error).message;
    $jsonResponse(res, response, CONSTANT.RESPONSE_SERVER_ERROR);
  }
};
export const audioToTextGet = async (req: Request, res: Response) => {
  let response: audioToTextTranscriptionGetResponse = {
    status: false,
    msg: "Something went wrong.",
    res: null,
  };
  try {
    response = await audioToTextGetService(response);
    $jsonResponse(res, response, CONSTANT.RESPONSE_OK);
  } catch (error) {
    response.msg = (error as Error).message;
    $jsonResponse(res, response, CONSTANT.RESPONSE_SERVER_ERROR);
  }
};
