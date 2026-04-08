import { Router } from "express";
import { getUser, getAll, getMe } from "../../controllers/users";
import { authMiddleware } from "../../middlewares/auth.middleware";

const userRouter = Router();

userRouter.get("/", getAll);
userRouter.get("/me", authMiddleware, getMe);
userRouter.get("/:id", getUser);

export default userRouter;
