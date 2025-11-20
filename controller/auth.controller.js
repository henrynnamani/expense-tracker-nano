import { User } from "../model/user.model.js";
import { checkUserExist, createUser } from "../services/user.service.js";
import { generateToken } from "../util/jwt.js";
import { authValidator } from "../validator/auth.validator.js";
import * as bcrypt from "bcryptjs";

export const registerUser = async (req, res) => {
  const body = req.body;
  const salt = await bcrypt.genSalt(10);

  try {
    const validatedBody = authValidator.parse(body);
    // verify that the user does not already eixst
    const record = await checkUserExist(validatedBody.email);

    if (record) {
      res
        .json({
          message: "Entity not found",
        })
        .status(404);
      return;
    }
    // hash the password
    const hashedPassword = await bcrypt.hash(validatedBody.password, salt);

    // create user
    const user = await createUser({
      ...validatedBody,
      password: hashedPassword,
    });

    user.password = "";

    // generate Token
    const payload = {
      sub: user._id,
      email: user.email,
    };

    const token = generateToken(payload);

    // return token
    res.status(201).json({
      data: {
        user,
        access_token: token,
      },
    });
  } catch (err) {
    res
      .json({
        message: "Something went wrong",
      })
      .status(500);
  }
};

export const loginUser = async (req, res) => {
  const body = req.body;

  try {
    const validatedBody = authValidator.parse(body);
    // check user exist
    const record = await checkUserExist(validatedBody.email);

    if (!record) {
      res
        .json({
          message: "Entity not found",
        })
        .status(404);
      return;
    }
    // verify hashed password correct
    const isValidPassword = await bcrypt.compare(
      validatedBody.password,
      record.password
    );

    if (!isValidPassword) {
      res
        .json({
          message: "Invalid Credential",
        })
        .status(400);
      return;
    }

    const payload = {
      sub: record._id,
      email: record.email,
    };
    // generate token
    const token = generateToken(payload);
    // return token

    record.password = "";

    res
      .json({
        data: {
          user: record,
          access_token: token,
        },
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
