import { z } from "zod";

export const expenseValidator = z.object({
  description: z.string(),
  amount: z.number(),
});

export const updateExpenseValidator = z.object({
  description: z.string().optional(),
  amount: z.number().optional(),
});
