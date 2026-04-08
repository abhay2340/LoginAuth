import { NextFunction, Request, Response } from "express";
import logger from "../../config/logger.config";
import { getAllUsers, getUserById } from "../../services/user.service";

export const getAll = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<any> => {
  try {
    const users = await getAllUsers();

    logger.info("Users fetched", { count: users.length });

    return res.status(200).json({
      success: true,
      data: users,
    });
  } catch (error) {
    logger.error("Error fetching users", { error });
    next(error);
  }
};

export const getUser = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction,
): Promise<any> => {
  try {
    const id = Number(req.params.id);
    const user = await getUserById(id);

    logger.info("User fetched", { userId: id.toString() });

    return res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    logger.error("Error fetching user", { error });
    next(error);
  }
};

export const getMe = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<any> => {
  try {
    const userId = Number(req.user?.userId);
    if (!userId || isNaN(userId)) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }
    const user = await getUserById(userId);

    logger.info("Current user fetched", { userId: userId.toString() });

    return res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    logger.error("Error fetching current user", { error });
    next(error);
  }
};
