import { Router } from "express";
import authRoutes from "./auth.routes";
import websiteRoutes from "./website.routes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/websites", websiteRoutes);

export default router;
