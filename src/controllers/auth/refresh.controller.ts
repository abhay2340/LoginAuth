import { NextFunction, Request, Response } from "express";
import logger from "../../config/logger.config";
import { refreshUser } from "../../services/auth.service";

export const refreshHandler = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    res.send("Refresh");
    const { refreshToken } = req.body;
    const { user, accessToken } = await refreshUser(refreshToken);

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    logger.info("Token refreshed successfully", {
      data: { user, accessToken },
    });
  } catch (error: any) {
    logger.error("Error refreshing token", { error });
    next(error);
  }
};
