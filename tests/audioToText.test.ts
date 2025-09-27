import request from "supertest";
import app from "../src";
import mongoose from "mongoose";
// We can also import TaskService, but we’ll show mocking in example test below.

describe("AudioToText API", () => {
  // Clear database
  // Close connection
  afterAll(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
  });

  // Clear timers
  // Restore mocks
  afterEach(async () => {
    jest.clearAllTimers();
    jest.restoreAllMocks();
  });
  /**
   * BUG FIX TEST
   * We want to encsure GET /api/v1/audio-to-text/transcription => should return 200
   */
  it("GET /api/v1/audio-to-text/transcription => should return 200", async () => {
    const response = await request(app).get(
      "/api/v1/audio-to-text/transcription"
    );
    expect(response.status).toBe(200);
  });

  /**
   * BUG FIX TEST
   * We want to encsure POST /api/v1/audio-to-text/transcription => should return 201
   */
  it("POST /api/v1/audio-to-text/transcription => should return 201", async () => {
    const response = await request(app)
      .post("/api/v1/audio-to-text/transcription")
      .send({
        audioUrl:
          "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
      });
    expect(response.status).toBe(201);
  });
  /**
   * BUG FIX TEST
   * We want to encsure POST /api/v1/audio-to-text/azure-transcription => should return 201
   */
  it("POST /api/v1/audio-to-text/azure-transcription => should return 201", async () => {
    const response = await request(app)
      .post("/api/v1/audio-to-text/azure-transcription")
      .send({
        audioUrl:
          "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
      });
    expect(response.status).toBe(201);
  });
});
