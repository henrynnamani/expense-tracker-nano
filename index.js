import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./database/db.config.js";
import expenseRouter from "./router/expense.router.js";
import authRouter from "./router/auth.router.js";
import { authMiddleware } from "./middleware/auth.middleware.js";

dotenv.config({ path: ".env" });

connectDB();

const app = express();

app.use(express.json());

app.use(cors());

app.use("/expenses", authMiddleware, expenseRouter);

app.use("/auth", authRouter);

app.listen("3000", () => {
  console.log("Server is running");
});
