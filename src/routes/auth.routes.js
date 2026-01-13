import { Router } from "express";
import { adminLogin } from "../controllers/auth.controller.js";
import { validate } from "../middleware/validate.js";
import { loginSchema } from "../validators/index.js";
import { register, login } from "../controllers/auth.controller.js";
import { upload } from "../middleware/upload.js";
const router = Router();
router.post("/admin/login", validate(loginSchema), adminLogin);

router.post("/register", upload.single("profileImage"), register); 
router.post("/login", login);
export default router;
