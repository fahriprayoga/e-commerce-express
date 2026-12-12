import express from "express";
import dotenv from "dotenv";
import usersRouter from "./users.js";
import productsRouter from "./products.js";
import authenticate from "../middleware/authenticate.js";

dotenv.config();
const router = express.Router();

router.use("/users", usersRouter);
router.use("/products", authenticate, productsRouter);

export default router;
