import express from "express";
import { validateRequestBody } from "../../validators";
import {
  signupSchema,
  loginSchema,
  logoutSchema,
  refreshSchema,
} from "../../validators/auth";
import { signupHandler } from "../../controllers/auth/sign-up.controller";
import { loginHandler } from "../../controllers/auth";
import { refreshHandler } from "../../controllers/auth/refresh.controller";

const authRouter = express.Router();

authRouter.post("/register", validateRequestBody(signupSchema), signupHandler);

authRouter.post("/login", validateRequestBody(loginSchema), loginHandler);

authRouter.post("/logout", validateRequestBody(logoutSchema), (req, res) => {
  res.send("Logout");
});

authRouter.post("/refresh", validateRequestBody(refreshSchema), refreshHandler);

export default authRouter;
