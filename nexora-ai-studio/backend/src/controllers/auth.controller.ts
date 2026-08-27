import type { Request, Response } from "express";
import { authService } from "../services/auth.service";
import { userRepository } from "../repositories/user.repository";
import { sendSuccess } from "../utils/apiResponse";
import { env } from "../config/env";
import { ApiError } from "../utils/ApiError";

const REFRESH_COOKIE_NAME = "refreshToken";

function refreshCookieOptions() {
  return {
    httpOnly: true,
    secure: env.isProduction,
    sameSite: "lax" as const,
    maxAge: env.JWT_REFRESH_EXPIRES_IN_MS,
    path: "/api/auth",
  };
}

function requestMeta(req: Request) {
  return {
    userAgent: req.headers["user-agent"] ?? null,
    ipAddress: req.ip ?? null,
  };
}

function setRefreshCookie(res: Response, refreshToken: string) {
  res.cookie(REFRESH_COOKIE_NAME, refreshToken, refreshCookieOptions());
}

function clearRefreshCookie(res: Response) {
  res.clearCookie(REFRESH_COOKIE_NAME, { path: "/api/auth" });
}

export const authController = {
  async register(req: Request, res: Response) {
    const { user, tokens } = await authService.register(req.body, requestMeta(req));
    setRefreshCookie(res, tokens.refreshToken);
    sendSuccess(
      res,
      { user, tokens: { accessToken: tokens.accessToken, expiresIn: 900 } },
      201,
      "Account created. Check the server console for the (mock) verification email."
    );
  },

  async login(req: Request, res: Response) {
    const { user, tokens } = await authService.login(req.body, requestMeta(req));
    setRefreshCookie(res, tokens.refreshToken);
    sendSuccess(res, { user, tokens: { accessToken: tokens.accessToken, expiresIn: 900 } });
  },

  async logout(req: Request, res: Response) {
    const refreshToken = req.cookies?.[REFRESH_COOKIE_NAME];
    if (refreshToken) {
      await authService.logout(refreshToken);
    }
    clearRefreshCookie(res);
    sendSuccess(res, null, 200, "Logged out");
  },

  async refresh(req: Request, res: Response) {
    const refreshToken = req.cookies?.[REFRESH_COOKIE_NAME];
    if (!refreshToken) {
      throw ApiError.unauthorized("No refresh token provided");
    }

    const { user, tokens } = await authService.refresh(refreshToken, requestMeta(req));
    setRefreshCookie(res, tokens.refreshToken);
    sendSuccess(res, { user, tokens: { accessToken: tokens.accessToken, expiresIn: 900 } });
  },

  async forgotPassword(req: Request, res: Response) {
    await authService.forgotPassword(req.body.email);
    sendSuccess(res, null, 200, "If that email exists, a reset link has been sent.");
  },

  async resetPassword(req: Request, res: Response) {
    await authService.resetPassword(req.body);
    sendSuccess(res, null, 200, "Password reset successfully. Please log in.");
  },

  async verifyEmail(req: Request, res: Response) {
    await authService.verifyEmail(req.body.token);
    sendSuccess(res, null, 200, "Email verified successfully.");
  },

  async me(req: Request, res: Response) {
    const user = await userRepository.findById(req.user!.sub);
    if (!user) {
      throw ApiError.notFound("User not found");
    }
    sendSuccess(res, { user: authService.toPublicUser(user) });
  },
};
