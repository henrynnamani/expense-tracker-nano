import mongoose from "mongoose";

const ExpenseSchema = new mongoose.Schema(
  {
    description: {
      type: String,
      null: false,
    },
    amount: {
      type: Number,
      null: false,
    },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export const Expense = mongoose.model("expense", ExpenseSchema);
