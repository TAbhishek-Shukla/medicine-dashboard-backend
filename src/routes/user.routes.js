import { Router } from "express";
import { requireAuth, requireAdmin } from "../middleware/auth.js";
import { listUsers, toggleUserEnabled } from "../controllers/user.controller.js";
import { validate } from "../middleware/validate.js";
import { paginationSchema, idParamSchema } from "../validators/index.js";

const router = Router();
router.get("/", requireAuth, requireAdmin, validate(paginationSchema), listUsers);
router.patch("/:id/toggle", requireAuth, requireAdmin, validate(idParamSchema), toggleUserEnabled);
export default router;
