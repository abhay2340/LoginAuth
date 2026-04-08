import { NextFunction, Request, Response } from "express";
import logger from "../../config/logger.config";
import { loginUser } from "../../services/auth.service";

export const loginHandler = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { user, accessToken, refreshToken } = await loginUser(req.body);

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    logger.info("User logged in successfully", { data: { user, accessToken } });
    res.status(200).json({ success: true, data: { user, accessToken } });
  } catch (error: any) {
    logger.error("Error logging in user", { error });
    next(error);
  }
};
