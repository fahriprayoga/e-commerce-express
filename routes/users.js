import express from "express";
import dotenv from "dotenv";
import { login, register } from "../controllers/auth.js";
import validate from "../middleware/validate.js";
import { registerSchema, loginSchema } from "../validations/users.js";

dotenv.config();
const router = express.Router();

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);

export default router;
