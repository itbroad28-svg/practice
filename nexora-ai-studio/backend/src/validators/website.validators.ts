export {
  createWebsiteSchema,
  updateWebsiteSchema,
  paginationQuerySchema,
} from "@shared/schemas";
import { z } from "zod";

export const websiteIdParamSchema = z.object({
  id: z.string().min(1, "Website id is required"),
});
