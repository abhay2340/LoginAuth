import { prisma } from "../lib/prisma";
import { LoginSchema, type SignupSchema } from "../validators/auth";
import { BadRequestError, UnauthorizedError } from "../utils/errors/app.error";
import bcrypt from "bcrypt";
import { generateAccessToken, generateRefreshToken } from "./jwt.service";

export const registerUser = async (data: SignupSchema) => {
  const { email, password, name } = data;

  const userAlreadyExist = await prisma.user.findUnique({
    where: { email },
  });

  if (userAlreadyExist) {
    throw new BadRequestError("User already exist");
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: {
      email,
      name,
      password: hashedPassword,
    },
  });

  return { name, email, id: user.id };
};

export const loginUser = async (data: LoginSchema) => {
  const { email, password } = data;

  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw new UnauthorizedError("Invalid credentials email");
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    throw new UnauthorizedError("Invalid credentials password");
  }
  console.log(
    user.id,
    "Cross emoji  ❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌",
  );
  const accessToken = generateAccessToken(user.id);
  const refreshToken = generateRefreshToken();

  await prisma.session.create({
    data: {
      userId: user.id,
      refreshToken,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // expire in 7 days
    },
  });

  return {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
    },
    accessToken,
    refreshToken,
  };
};

export const refreshUser = async (incomingToken: string) => {
  // 1. Get all sessions (since tokens are hashed)
  const sessions = await prisma.session.findMany();

  let validSession = null;

  // 2. Compare hashed tokens
  for (const session of sessions) {
    const isMatch = await bcrypt.compare(incomingToken, session.refreshToken);
    if (isMatch) {
      validSession = session;
      break;
    }
  }

  if (!validSession) {
    throw new UnauthorizedError("Invalid refresh token");
  }

  // 3. Check expiry
  if (validSession.expiresAt < new Date()) {
    throw new UnauthorizedError("Refresh token expired");
  }

  // 4. Get user
  const user = await prisma.user.findUnique({
    where: { id: validSession.userId },
    select: {
      id: true,
      email: true,
      name: true,
    },
  });

  if (!user) {
    throw new UnauthorizedError("Invalid refresh token");
  }

  // 🔥 5. ROTATION: delete old session
  await prisma.session.delete({
    where: { id: validSession.id },
  });

  // 🔥 6. Generate new tokens
  const newRefreshToken = generateRefreshToken();
  const hashedRefreshToken = await bcrypt.hash(newRefreshToken, 10);

  const accessToken = generateAccessToken(user.id);

  // 7. Store new session
  await prisma.session.create({
    data: {
      userId: user.id,
      refreshToken: hashedRefreshToken,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
  });

  return {
    user,
    accessToken,
    refreshToken: newRefreshToken, // raw → send via cookie
  };
};
