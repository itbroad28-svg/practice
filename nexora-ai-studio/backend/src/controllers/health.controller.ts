import type { Request, Response } from "express";
import { prisma } from "../config/prisma";
import { sendSuccess } from "../utils/apiResponse";

export const healthController = {
  /** Liveness probe — process is up. */
  health(_req: Request, res: Response) {
    sendSuccess(res, { status: "ok", timestamp: new Date().toISOString() });
  },

  /** Readiness probe — process is up AND can reach its dependencies (DB). */
  async ready(_req: Request, res: Response) {
    try {
      await prisma.$queryRaw`SELECT 1`;
      sendSuccess(res, { status: "ready", database: "connected" });
    } catch {
      res.status(503).json({
        success: false,
        error: { code: "NOT_READY", message: "Database connection unavailable" },
      });
    }
  },
};
