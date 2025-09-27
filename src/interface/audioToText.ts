export interface audioToTextTranscriptionPostRequest {
  audioUrl: string;
}
export interface azureTranscriptionPostRequest {
  audioUrl: string;
}
export interface audioToTextTranscriptionPostResponse {
  status: boolean;
  msg: string;
  res: {
    _id: string;
  } | null;
}
export interface audioToTextTranscriptionGetResponse {
  status: boolean;
  msg: string;
  res: Array<{
    _id: string;
    audioUrl: string;
    transcription: string;
    createdAt: Date;
  }> | null;
}

export interface azureTranscriptionPostResponse {
  status: boolean;
  msg: string;
  res: {
    _id: string;
  } | null;
}

export interface azureTranscriptionGetResponse {
  status: boolean;
  msg: string;
  res: Array<{
    _id: string;
    audioUrl: string;
    transcription: string;
    createdAt: Date;
  }> | null;
}
