import { body } from "express-validator";
export const audioToTextTranscriptionPostValidation = [
  body("audioUrl", "Please enter audio URL.")
    .not()
    .isEmpty()
    .isURL()
    .withMessage("Please enter valid URL")
    .trim()
    .custom((value) => {
      if (
        !value.endsWith(".mp3") &&
        !value.endsWith(".wav") &&
        !value.endsWith(".m4a") &&
        !value.endsWith(".flac")
      ) {
        throw new Error("Only .mp3, .wav, .m4a and .flac formats are allowed!");
      }
      return true;
    }),
];
export const azureTranscriptionPostValidation = [
  body("audioUrl", "Please enter audio URL.")
    .not()
    .isEmpty()
    .isURL()
    .withMessage("Please enter valid URL")
    .trim()
    .custom((value) => {
      if (
        !value.endsWith(".mp3") &&
        !value.endsWith(".wav") &&
        !value.endsWith(".m4a") &&
        !value.endsWith(".flac")
      ) {
        throw new Error("Only .mp3, .wav, .m4a and .flac formats are allowed!");
      }
      return true;
    }),
];
