import { NextFunction, Request, Response } from "express";
import { type SignupSchema } from "../../validators/auth";
import { prisma } from "../../lib/prisma";

export const signupHandler = async (
  req: Request<any, any, SignupSchema>,
  res: Response,
  next: NextFunction,
) => {
  const { email, password, name } = req.body;
  const userAlreadyExist = await prisma.user.findUnique({
    where: {
      email,
    },
  });
  if (userAlreadyExist) {
    res.status(400).json({ message: "User already exist" });
    return;
  }
  const user = await prisma.user.create({
    data: {
      email,
      name,
      password,
    },
  });
  res.status(200).json({ message: "User created successfully", user });
};
