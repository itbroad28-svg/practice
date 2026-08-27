import { Router } from "express";
import { websiteController } from "../controllers/website.controller";
import { asyncHandler } from "../utils/asyncHandler";
import { validateBody, validateQuery } from "../middleware/validate";
import { requireAuth } from "../middleware/auth";
import {
  createWebsiteSchema,
  updateWebsiteSchema,
  paginationQuerySchema,
  websiteIdParamSchema,
} from "../validators/website.validators";
import type { NextFunction, Request, Response } from "express";

const router = Router();

router.use(requireAuth);

function validateParams(schema: typeof websiteIdParamSchema) {
  return (req: Request, _res: Response, next: NextFunction) => {
    req.params = schema.parse(req.params) as unknown as typeof req.params;
    next();
  };
}

router.get("/", validateQuery(paginationQuerySchema), asyncHandler(websiteController.list));
router.post("/", validateBody(createWebsiteSchema), asyncHandler(websiteController.create));
router.get("/:id", validateParams(websiteIdParamSchema), asyncHandler(websiteController.getById));
router.patch(
  "/:id",
  validateParams(websiteIdParamSchema),
  validateBody(updateWebsiteSchema),
  asyncHandler(websiteController.update)
);
router.delete("/:id", validateParams(websiteIdParamSchema), asyncHandler(websiteController.remove));

export default router;
