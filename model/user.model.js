import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  email: String,
  password: String,
});

userSchema.virtual("expenses", {
  localField: "_id",
  foreignField: "user",
  ref: "expense",
});

userSchema.set("toJSON", true);
userSchema.set("toObject", true);

export const User = mongoose.model("User", userSchema);
