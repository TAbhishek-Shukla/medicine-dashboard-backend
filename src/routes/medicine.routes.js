import { Router } from "express";
import { requireAuth, requireAdmin } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";
import { validate } from "../middleware/validate.js";
import { paginationSchema, createMedicineSchema, updateMedicineSchema, idParamSchema } from "../validators/index.js";
import { createMedicine, listMedicines, getMedicine, updateMedicine, deleteMedicine } from "../controllers/medicine.controller.js";

const router = Router();
router.post("/", requireAuth, requireAdmin, upload.single("image"), validate(createMedicineSchema), createMedicine);
router.get("/", requireAuth, requireAdmin, validate(paginationSchema), listMedicines);
router.get("/:id", requireAuth, requireAdmin, validate(idParamSchema), getMedicine);
router.patch("/:id", requireAuth, requireAdmin, upload.single("image"), validate(updateMedicineSchema), updateMedicine);
router.delete("/:id", requireAuth, requireAdmin, validate(idParamSchema), deleteMedicine);
export default router;
