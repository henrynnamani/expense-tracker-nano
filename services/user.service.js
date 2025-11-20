import { User } from "../model/user.model.js";

export const createUser = async (user) => {
  try {
    const record = new User(user);

    return await record.save();
  } catch (err) {
    console.error(err);
  }
};

export const checkUserExist = async (email) => {
  return await User.findOne({ email });
};
