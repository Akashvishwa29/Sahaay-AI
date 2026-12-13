/** Base typed application error with HTTP status and safe public message. */
export class AppError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(message: string, status = 500, code = "INTERNAL_ERROR") {
    super(message);
    this.name = "AppError";
    this.status = status;
    this.code = code;
  }
}

/** Raised when request payloads fail Zod, MIME, or size validation. */
export class ValidationError extends AppError {
  constructor(message: string, code = "VALIDATION_ERROR") {
    super(message, 400, code);
    this.name = "ValidationError";
  }
}

/** Raised when a client exceeds API rate limits. */
export class RateLimitError extends AppError {
  readonly retryAfterSeconds: number;

  constructor(message: string, retryAfterSeconds = 60) {
    super(message, 429, "RATE_LIMITED");
    this.name = "RateLimitError";
    this.retryAfterSeconds = retryAfterSeconds;
  }
}

/** Raised when upstream payload exceeds safe body size limit. */
export class PayloadTooLargeError extends AppError {
  constructor(message = "Request body exceeds maximum allowed size.") {
    super(message, 413, "PAYLOAD_TOO_LARGE");
    this.name = "PayloadTooLargeError";
  }
}

/**
 * Converts any thrown error into a privacy-safe public payload without leaking
 * stack traces, internal paths, or API credentials.
 */
export function toSafeErrorPayload(err: unknown): {
  status: number;
  body: { error: string; code: string };
  headers?: Record<string, string>;
} {
  if (err instanceof RateLimitError) {
    return {
      status: err.status,
      body: { error: err.message, code: err.code },
      headers: { "Retry-After": String(err.retryAfterSeconds) },
    };
  }
  if (err instanceof AppError) {
    return {
      status: err.status,
      body: { error: err.message, code: err.code },
    };
  }
  return {
    status: 500,
    body: {
      error: "Unexpected server error. Please call 112 directly if urgent.",
      code: "INTERNAL_ERROR",
    },
  };
}
