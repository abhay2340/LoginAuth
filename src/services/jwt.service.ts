import jwt from "jsonwebtoken";
import crypto from "crypto";

export const generateAccessToken = (userId: number) => {
  console.log(
    userId,
    process.env.JWT_SECRET,
    "Cross emoji  ❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌",
  );

  return jwt.sign({ userId: userId.toString() }, process.env.JWT_SECRET!, {
    expiresIn: "15m",
  });
};

export const generateRefreshToken = () => {
  return crypto.randomBytes(64).toString("hex");
};
