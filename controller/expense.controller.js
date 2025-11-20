import { Expense } from "../model/expense.model.js";
import { User } from "../model/user.model.js";
import {
  expenseValidator,
  updateExpenseValidator,
} from "../validator/expense.validator.js";

export const addExpense = async (req, res) => {
  const body = req.body;

  try {
    const validatedBody = expenseValidator.parse(body);

    const expense = await Expense.create({
      ...validatedBody,
      user: req.user.sub,
    });

    res.json({
      data: expense,
      message: "Expense created succesfully",
    });
  } catch (err) {
    res
      .json({
        message: "Something went wrong",
      })
      .status(500);
  }
};

export const deleteExpense = async (req, res) => {
  const id = req.params.id;
  try {
    const record = await expenseExist(id);

    if (!record) {
      res.status(404).json({
        messsage: "Entity not found",
      });
      return;
    }

    await Expense.findByIdAndDelete(id);

    res.sendStatus(204);
  } catch (err) {
    res.status(500).json({
      message: "Something went wrong",
    });
  }
};

export const updateExpense = async (req, res) => {
  const id = req.params.id;
  const body = req.body;

  try {
    const validatedBody = updateExpenseValidator.parse(body);

    const record = await expenseExist(id);

    if (!record) {
      res
        .json({
          message: "Entity not found",
        })
        .status(404);
      return;
    }

    const newRecord = await Expense.findByIdAndUpdate(id, validatedBody, {
      new: true,
    });

    res
      .json({
        message: "Entity updated successfully",
        data: newRecord,
      })
      .status(200);
  } catch (err) {
    res
      .json({
        message: "Something went wrong",
      })
      .status(500);
  }
};

export const getExpense = async (req, res) => {
  const id = req.params.id;
  try {
    const expense = await expenseExist(id);

    if (!expense) {
      res
        .json({
          message: "Entity not found",
        })
        .status(404);
      return;
    }

    res
      .json({
        data: expense,
      })
      .status(200);
  } catch (err) {
    res
      .json({
        message: "Something went wrong",
      })
      .status(500);
  }
};

export const getlAllExpense = async (req, res) => {
  const user_id = req.user.sub;
  try {
    const user = await User.findById(user_id).populate("expenses");

    res.status(200).json({
      data: user.expenses,
    });
  } catch (err) {
    console.log(err);
    res
      .json({
        message: "Something went wrong",
      })
      .status(500);
  }
};

const expenseExist = async (id) => {
  return await Expense.findById(id);
};
