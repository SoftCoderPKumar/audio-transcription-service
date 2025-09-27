import fs from "fs";
import axios from "axios";
/**
 * Downloads an audio file from a given URL and saves it to a given file path.
 *
 * @param {string} url - The URL of the audio file to download.
 * @param {string} filePath - The file path to save the downloaded audio file.
 * @param {number} retries - The number of times to retry the download if it fails.
 * @param {number} delayMs - The delay in milliseconds to wait before retrying the download.
 *
 * @returns {Promise<void>} - A promise that resolves when the audio file has been downloaded successfully.
 *
 * @throws {Error} - Throws an error if the download fails after the specified number of retries.
 */
export const downloadAudioFile = async (
  url: string,
  filePath: string,
  retries: number,
  delayMs: number
) => {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      console.log(`Attempt ${attempt} to download: ${url}`);
      const audioResponse = await axios.get(url, {
        responseType: "stream",
      });

      if (audioResponse.status !== 200)
        throw new Error(`Failed to download ${url}`);

      const writer = fs.createWriteStream(filePath);

      audioResponse.data.pipe(writer);

      return new Promise<void>((resolve, reject) => {
        writer.on("finish", () => {
          writer.close();
          console.log(`File saved at: ${filePath}`);
          resolve();
        });
        writer.on("error", (err) => {
          fs.unlink(filePath, () => {});
          reject(new Error(`Failed to write audio file: ${err.message}`));
        });
        audioResponse.data.on("error", (err: Error) => {
          fs.unlink(filePath, () => {});
          reject(new Error(`Failed to write audio file: ${err.message}`));
        });
      });
    } catch (error) {
      console.error(`Attempt ${attempt} failed:`, (error as Error).message);

      if (attempt < retries) {
        console.log(`Retrying in ${delayMs / 1000}s...`);
        await new Promise((res) => setTimeout(res, delayMs));
      } else {
        throw new Error(
          `Download failed after ${retries} attempts:${
            (error as Error).message
          } `
        );
      }
    }
  }
};
