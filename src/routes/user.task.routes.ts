import { NextFunction, Request, Response, Router } from "express";
import { authenticate } from "../middlewares/auth.middleware";
import { createUserTask, deleteUserTaskById, getUserTaskById, getUserTasks, updateUserTaskById } from "../services/user.task.service";
import { AppError } from "../errors/AppError";

export const userTaskRouter = Router();

userTaskRouter.use(authenticate);

userTaskRouter.get('/', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user?.userId;

        if (!userId) {
            throw new AppError(401, 'Missing user id.');
        }

        const tasks = await getUserTasks(userId);

        return res.status(200).json({
            success: true,
            data: { tasks }
        });
    } catch(error) {
        next(error);
    }
});

userTaskRouter.get('/:taskId', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user?.userId;
        const taskId = req.params.taskId;

        if (!userId) {
            throw new AppError(401, 'Missing user id.');
        }

        if (!taskId || typeof taskId !== 'string') {
            throw new AppError(400, 'Invalid request');
        }

        const task = await getUserTaskById(userId, taskId);

        return res.status(200).json({
            success: true,
            data: { task }
        });
    } catch(error) {
        next(error);
    }
});

userTaskRouter.post('/', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user?.userId;
        const title = req.body.title;

        if (!userId) {
            throw new AppError(401, 'Missing user id.');
        }

        const task = await createUserTask(userId, title);

        return res.status(201).json({
            success: true,
            data: { task }
        });
    } catch(error) {
        next(error);
    }
});

userTaskRouter.patch('/:taskId', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user?.userId;
        const taskId = req.params.taskId;
        const title = req.body.title;

        if (!userId) {
            throw new AppError(401, 'Missing user id.');
        }

        if (!taskId || typeof taskId !== 'string') {
            throw new AppError(400, 'Invalid request');
        }

        const task = await updateUserTaskById(userId, taskId, title);

        return res.status(200).json({
            success: true,
            data: { task }
        });
    } catch(error) {
        next(error);
    }
});

userTaskRouter.delete('/:taskId', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user?.userId;
        const taskId = req.params.taskId;

        if (!userId) {
            throw new AppError(401, 'Missing user id.');
        }

        if (!taskId || typeof taskId !== 'string') {
            throw new AppError(400, 'Invalid request');
        }

        await deleteUserTaskById(userId, taskId);

        return res.status(200).json({
            success: true,
            message: 'Task deleted successfully.'
        });
    } catch(error) {
        next(error);
    }
});
