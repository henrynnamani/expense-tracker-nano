import { Router } from "express";
import {
  addExpense,
  deleteExpense,
  getExpense,
  getlAllExpense,
  updateExpense,
} from "../controller/expense.controller.js";

const router = Router();

router.post("", addExpense);

router.delete("/:id", deleteExpense);

router.put("/:id", updateExpense);

router.get("/:id", getExpense);

router.get("", getlAllExpense);

export default router;
