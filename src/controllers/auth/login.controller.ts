import { NextFunction, Request, Response } from "express";
import logger from "../../config/logger.config";

export const loginHandler = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  logger.info("Login request received");
  res.status(200).json({ message: "Login" });
};

// 1. have some unique id generator

// 2. put the id in the current request
