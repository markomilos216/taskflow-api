import { Router } from "express";
import { authRouter } from "./auth.routes";
import { userTaskRouter } from "./user.task.routes";

export const apiRouter: Router = Router();

apiRouter.use('/auth', authRouter);
apiRouter.use('/tasks', userTaskRouter);