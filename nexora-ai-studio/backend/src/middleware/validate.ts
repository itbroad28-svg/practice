import type { NextFunction, Request, Response } from "express";
import type { ZodTypeAny } from "zod";

/** Validates `req.body` against a Zod schema, replacing it with the parsed (typed) value. */
export function validateBody(schema: ZodTypeAny) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    req.body = schema.parse(req.body);
    next();
  };
}

/** Validates `req.query` against a Zod schema, storing the parsed value on `req.validatedQuery`. */
export function validateQuery(schema: ZodTypeAny) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    req.validatedQuery = schema.parse(req.query);
    next();
  };
}

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      validatedQuery?: unknown;
    }
  }
}
