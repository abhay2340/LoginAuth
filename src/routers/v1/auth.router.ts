import express from "express";
import { validateRequestBody } from "../../validators";
import {
  signupSchema,
  loginSchema,
  logoutSchema,
  refreshSchema,
} from "../../validators/auth";
import { signupHandler } from "../../controllers/auth/sign-up.controller";

const authRouter = express.Router();

authRouter.post("/register", validateRequestBody(signupSchema), signupHandler);

authRouter.post("/login", validateRequestBody(loginSchema), (req, res) => {
  res.send("Login");
});

authRouter.post("/logout", validateRequestBody(logoutSchema), (req, res) => {
  res.send("Logout");
});

authRouter.post("/refresh", validateRequestBody(refreshSchema), (req, res) => {
  res.send("Refresh");
});

export default authRouter;
