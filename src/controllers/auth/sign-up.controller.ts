import { NextFunction, Request, Response } from "express";
import { type SignupSchema } from "../../validators/auth";
import logger from "../../config/logger.config";
import { registerUser } from "../../services/auth.service";

export const signupHandler = async (
  req: Request<any, any, SignupSchema>,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user = await registerUser(req.body);
    logger.info("User created successfully", { data: user });
    res.status(200).json({ message: "User created successfully", data: user });
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ message: error.message });
      return;
    }
    logger.error("Error creating user", { error });
    next(error);
  }
};
