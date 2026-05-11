import express from "express";
import colors from "colors";
import dotenv from "dotenv";
import router from "./routes/user.route.js";
import ticketRouter from "./routes/ticket.route.js";
import { errorHandler } from "./middleware/error.middleware.js";
import { connectDB } from "./config/db.js";
dotenv.config();

const PORT = process.env.PORT || 8000;

connectDB();

const app = express();

// MIDDLEWARES
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to the Support Desk App",
  });
});

// ROUTES
app.use("/api/users", router);
app.use("/api/tickets", ticketRouter);
app.use(errorHandler);

app.listen(PORT, () => console.log(`>>> Server started on ${PORT}`));
