## Audio Transcription Service

**Stack:** Node.js + TypeScript • Express • MongoDB

## Project overview

This small service exposes a simple HTTP API to accept an audio URL, (mock) download and "transcribe" the audio, persist the transcription into MongoDB and return the stored record id. It also provides a read endpoint to fetch transcriptions from the last 30 days.

The repository follows a clean structure: controllers/routes, services, models and configuration. Basic error handling and environment configuration are included. A Jest test checks the transcription endpoint behavior..

## Features

`POST /transcription` — Accepts `{ "audioUrl": string }` and returns the MongoDB `_id` of the stored transcription record.

Mocked audio download.

Returns a dummy transcription (e.g. `"transcribed text"`).

Saves `{ audioUrl, transcription, createdAt }` to MongoDB.

Implements a simple retry for the mocked download.

`GET /transcriptions` — Returns transcriptions created within the last 30 days.

## Tech requirements satisfied

Node.js + TypeScript

Express framework

MongoDB (local / Atlas / MongoMemoryServer supported)

Clear services / controllers / models separation

Basic error handling

Environment configuration with `dotenv`

TypeScript interfaces for request/response shapes

Jest test example included

## Environment & setup

Copy `.env.example` → `.env` and set variables:

```plaintext

NODE_ENV=local
```

Install and run:

```plaintext
npm install
npm run build
npm start
npm run serve
```

For development with hot reload:

```plaintext
npm run dev
```

Run tests:

```plaintext
npm test
```

## API

### POST /transcription

**Request body**

```plaintext
{ "audioUrl": "https://example.com/sample.mp3" }
```

**Response (201)**

```plaintext
{
    "status": true,
    "msg": "Audio file downloaded successfully.",
    "res": {
        "_id": "68d7d2f3bdd09f1631a72a75"
    }
}
```

Errors return standard HTTP status codes and JSON 

```plaintext
{
"status": false,
"msg": "Download failed after 3 attempts:getaddrinfo ENOTFOUND www.learningcontainer.coms ",
"res": null
}
```

### GET /transcriptions

Fetches transcriptions created within the last 30 days. 

```plaintext
{
"status": true,
"msg": "Transcriptions fetched successfully.",
"res": [
        {
        "_id": "68d7aed6c76f20fba3e5af65",
        "audioUrl": "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
        "transcription": "transcribed text",
        "createdAt": "2025-09-27T09:31:02.716Z"
        }
    ]
}
```

## Data model (MongoDB)

Collection: `transcriptions`

Document fields:

```plaintext
interface Transcription {
  _id: ObjectId;
  audioUrl: string;
  transcription: string;
  createdAt: Date; // set on insert
}
```

## Indexing for large datasets

**Query to support:** 

```plaintext
await transcripts.createIndex({ transcript: "text" }); // Full-text search
await transcripts.createIndex({ createdAt: 1 });       // Fast recent queries
```

**Recommended index:**

A single-field ascending index on `createdAt`: `{ createdAt: 1 }`.

**Why:** This index efficiently supports range scans for recent documents. With 100M+ records you can also use a time-based TTL collection (if you want to automatically expire old records) or partition data by time (time-based sharding or monthly collections) to keep queries and index sizes manageable.

## Scalability & system design (handling 10k+ concurrent requests) — short practical notes

**Stateless app & containerization**: Run application instances in containers (Docker) behind a load balancer (e.g., NGINX, ELB). Ensure the app is stateless — persist state in MongoDB or external stores.

**Autoscaling & horizontal scaling**: Use Kubernetes / ECS to autoscale pods/tasks based on CPU, memory, or request/latency metrics.

**Queueing for heavy work**: Offload long-running transcriptions to a message queue (RabbitMQ, Kafka, or SQS). The API enqueues jobs and returns a job id; workers process audio and update DB asynchronously.

**Caching**: Add a cache layer (Redis) for frequently requested results or rate limiting counters.

**Storage & CDN**: If hosting audio files, use object storage (S3) and serve via CDN to reduce egress and latency.

**Monitoring & observability**: Add metrics (Prometheus), tracing (OpenTelemetry/Jaeger) and centralized logs.

These changes combined—containerization, autoscaling, queueing, caching—will allow the service to handle spiky traffic and maintain low latency at 10k+ concurrent requests.

### **Database Optimization**

MongoDB: create **indexes** on `transcription` (text index) and `createdAt`.

Use **sharding or replica sets** for higher throughput.

**Cluster Mode**: 

```plaintext
pm2 start dist/server.js -i max
```

or use Node’s `cluster` module.

## Retry strategy for downloads

A simple retry with exponential backoff is implemented in the download service (configurable max attempts, e.g. 3 attempts). Since downloads are mocked for this exercise, the same interface can later be used to call a real fetch and reuse retry logic.

## Tests

A Jest test verifies that `POST /transcription` stores a record and returns an id. When external network or MongoDB is undesirable in CI, tests use `mongodb-memory-server` to run an ephemeral MongoDB.

## Next steps / improvements

Integrate a real speech-to-text provider (Azure Speech, Google, Whisper) and make the transcription job async.

Add authentication & rate limiting.

Add pagination and richer filter options to GET `/transcriptions`.

If you want, I can also generate the code files (controllers, services, model, test) that this README describes — tell me which files to start with.