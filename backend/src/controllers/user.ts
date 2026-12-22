import { validationResult } from "express-validator";
import UserModel from "src/models/user";
import validationErrorParser from "src/util/validationErrorParser";

import type { RequestHandler } from "express";

type CreateUserBody = {
  name: string;
  profilePictureUrl?: string;
};

export const createUser: RequestHandler = async (req, res, next) => {
  const errors = validationResult(req);
  const { name, profilePictureUrl } = req.body as CreateUserBody;
  try {
    validationErrorParser(errors);
    const user = await UserModel.create({
      name,
      profilePictureUrl,
      dateCreated: Date.now(),
    });
    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};
