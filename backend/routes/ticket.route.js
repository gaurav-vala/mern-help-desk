import express from "express";

import {
  createTicket,
  getTickets,
  getTicket,
  deleteTicket,
  updateTicket,
} from "../controllers/ticket.controller.js";
import { protect } from "../middleware/auth.middleware.js";

export const router = express.Router();

router.route("/").get(protect, getTickets).post(protect, createTicket);
router
  .route("/:id")
  .get(protect, getTicket)
  .delete(protect, deleteTicket)
  .put(protect, updateTicket);

export default router;
