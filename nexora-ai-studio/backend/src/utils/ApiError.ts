import { API_ERROR_CODES, type ApiErrorCode } from "@shared/constants";

/**
 * Thrown from services/controllers to signal a well-formed API error.
 * Caught by the centralized error-handling middleware and mapped to the
 * standard `{ success: false, error: { code, message } }` envelope.
 */
export class ApiError extends Error {
  public readonly statusCode: number;
  public readonly code: ApiErrorCode;
  public readonly details?: unknown;

  constructor(statusCode: number, code: ApiErrorCode, message: string, details?: unknown) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }

  static badRequest(message: string, details?: unknown) {
    return new ApiError(400, API_ERROR_CODES.VALIDATION_ERROR, message, details);
  }

  static unauthorized(message = "Unauthorized") {
    return new ApiError(401, API_ERROR_CODES.UNAUTHORIZED, message);
  }

  static invalidCredentials(message = "Invalid email or password") {
    return new ApiError(401, API_ERROR_CODES.INVALID_CREDENTIALS, message);
  }

  static forbidden(message = "Forbidden") {
    return new ApiError(403, API_ERROR_CODES.FORBIDDEN, message);
  }

  static notFound(message = "Resource not found") {
    return new ApiError(404, API_ERROR_CODES.NOT_FOUND, message);
  }

  static conflict(message: string) {
    return new ApiError(409, API_ERROR_CODES.CONFLICT, message);
  }

  static internal(message = "Internal server error") {
    return new ApiError(500, API_ERROR_CODES.INTERNAL_ERROR, message);
  }
}
