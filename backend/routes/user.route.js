import express from "express";
import {
  getMe,
  loginUser,
  registerUser,
} from "../controllers/user.controller.js";
import { protect } from "../middleware/auth.middleware.js";

export const router = express.Router();

router.post("/", registerUser);
router.post("/login", loginUser);
router.get("/me", protect, getMe);

export default router;
