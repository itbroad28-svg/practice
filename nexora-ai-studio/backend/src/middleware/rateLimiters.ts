import rateLimit from "express-rate-limit";
import { sendError } from "../utils/apiResponse";
import { API_ERROR_CODES } from "@shared/constants";

/** Applied to auth routes (login, register, forgot-password, etc.) to slow brute-force attempts. */
export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, res) => {
    sendError(res, 429, API_ERROR_CODES.RATE_LIMITED, "Too many requests, please try again later");
  },
});

/** A looser limiter for general API traffic. */
export const apiRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 120,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, res) => {
    sendError(res, 429, API_ERROR_CODES.RATE_LIMITED, "Too many requests, please try again later");
  },
});
