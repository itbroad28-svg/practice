import type { Response } from "express";
import type { ApiErrorCode } from "@shared/constants";

/**
 * Sends the standard success envelope:
 *   { success: true, data: {...}, message?: "..." }
 */
export function sendSuccess<T>(
  res: Response,
  data: T,
  statusCode = 200,
  message?: string
): Response {
  return res.status(statusCode).json({
    success: true,
    data,
    ...(message ? { message } : {}),
  });
}

/**
 * Sends the standard error envelope:
 *   { success: false, error: { code, message, details? } }
 */
export function sendError(
  res: Response,
  statusCode: number,
  code: ApiErrorCode,
  message: string,
  details?: unknown
): Response {
  return res.status(statusCode).json({
    success: false,
    error: {
      code,
      message,
      ...(details !== undefined ? { details } : {}),
    },
  });
}
