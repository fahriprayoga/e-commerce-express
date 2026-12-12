import express from "express";
import dotenv from "dotenv";

dotenv.config();
const router = express.Router();

router.get("/", (req, res) => {
  res.send("Welcome to the Users API");
});

export default router;
