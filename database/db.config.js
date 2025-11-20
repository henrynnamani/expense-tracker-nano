import mongoose from "mongoose";

export const connectDB = async () => {
  const mongooseUri = process.env.MONGO_URI;
  await mongoose
    .connect(mongooseUri)
    .then(() => console.log("Database connected successfully"));
};
