import { Router } from "express";
import { requireAuth, requireAdmin } from "../middleware/auth.js";
import { listOrders, getOrder, updateOrderStatus, createOrder } from "../controllers/order.controller.js";
import { validate } from "../middleware/validate.js";
import { paginationSchema, updateOrderStatusSchema, idParamSchema, createOrderSchema } from "../validators/index.js";

const router = Router();

router.post("/", requireAuth, validate(createOrderSchema), createOrder);

router.get("/", requireAuth, requireAdmin, validate(paginationSchema), listOrders);
router.get("/:id", requireAuth, requireAdmin, validate(idParamSchema), getOrder);
router.patch("/:id/status", requireAuth, requireAdmin, validate(updateOrderStatusSchema), updateOrderStatus);
export default router;
