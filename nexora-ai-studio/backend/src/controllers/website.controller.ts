import type { Request, Response } from "express";
import { websiteService } from "../services/website.service";
import { sendSuccess } from "../utils/apiResponse";
import type { PaginationQuery } from "@shared/schemas";

export const websiteController = {
  async list(req: Request, res: Response) {
    const query = req.validatedQuery as PaginationQuery;
    const result = await websiteService.list(req.user!.sub, query);
    sendSuccess(res, result);
  },

  async getById(req: Request, res: Response) {
    const website = await websiteService.getById(req.params.id, req.user!.sub);
    sendSuccess(res, { website });
  },

  async create(req: Request, res: Response) {
    const website = await websiteService.create(req.user!.sub, req.body);
    sendSuccess(res, { website }, 201, "Website created");
  },

  async update(req: Request, res: Response) {
    const website = await websiteService.update(req.params.id, req.user!.sub, req.body);
    sendSuccess(res, { website }, 200, "Website updated");
  },

  async remove(req: Request, res: Response) {
    await websiteService.remove(req.params.id, req.user!.sub);
    sendSuccess(res, null, 200, "Website deleted");
  },
};
