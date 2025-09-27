export interface ConstantType {
  RESPONSE_OK: number;
  RESPONSE_CREATED: number;
  RESPONSE_ACCEPTED: number;
  RESPONSE_NO_CONTENT: number;
  RESPONSE_REDIRECT_PERMANENT: number;
  RESPONSE_NOT_MODIFIED: number;
  RESPONSE_REDIRECT_TEMPORARY: number;
  RESPONSE_BAD_REQUEST: number;
  RESPONSE_UNAUTHORIZED: number;
  RESPONSE_VALIDATION_ERROR: number;
  RESPONSE_FORBIDDEN: number;
  RESPONSE_NOT_FOUND: number;
  RESPONSE_CONFLICT: number;
  RESPONSE_SERVER_ERROR: number;
  RESPONSE_BAD_GATEWAY: number;
  RESPONSE_SERVICE_UNAVAILABLE: number;
  RESPONSE_GATEWAY_TIMEOUT: number;
}

export interface HttpsOptions {
  key: string;
  cert: string;
}
