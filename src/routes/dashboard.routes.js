import { Router } from "express";
import { requireAuth, requireAdmin } from "../middleware/auth.js";
import { getDashboardStats } from "../controllers/dashboard.controller.js";

const router = Router();
router.get("/", requireAuth, requireAdmin, getDashboardStats);
export default router;
