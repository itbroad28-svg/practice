import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { ApiError } from "../utils/ApiError";
import { sendError } from "../utils/apiResponse";
import { API_ERROR_CODES } from "@shared/constants";

export function notFoundHandler(req: Request, res: Response): void {
  sendError(res, 404, API_ERROR_CODES.NOT_FOUND, `Route not found: ${req.method} ${req.originalUrl}`);
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function errorHandler(err: unknown, req: Request, res: Response, _next: NextFunction): void {
  if (err instanceof ApiError) {
    sendError(res, err.statusCode, err.code, err.message, err.details);
    return;
  }

  if (err instanceof ZodError) {
    sendError(
      res,
      400,
      API_ERROR_CODES.VALIDATION_ERROR,
      "Request validation failed",
      err.flatten()
    );
    return;
  }

  // eslint-disable-next-line no-console
  console.error("[unhandled error]", err);
  sendError(res, 500, API_ERROR_CODES.INTERNAL_ERROR, "Something went wrong");
}
