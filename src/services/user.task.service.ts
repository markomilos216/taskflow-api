import { AppError } from "../errors/AppError";
import { createTask, deleteTaskById, findTaskById, getTasksByUserId, updateTaskById } from "../repositories/user.task.repository";
import { Task } from "../types/task";

export const getUserTasks = async (userId: string): Promise<Task[]> => {
    const tasks = await getTasksByUserId(userId);

    return tasks;
};

export const getUserTaskById = async (userId: string, taskId: string): Promise<Task> => {
    const task = await findTaskById(userId, taskId);

    if (!task) {
        throw new AppError(404, `No task with id ${taskId}`);
    }

    return task;
}

export const createUserTask = async (userId: string, title: unknown): Promise<Task> => {
    if (typeof title !== 'string') {
        throw new AppError(400, 'Invalid title format.');
    }

    const trimmedTitle = title.trim();

    if (trimmedTitle.length < 1) {
        throw new AppError(400, 'Title is required.');
    }

    return createTask(userId, trimmedTitle);
};

export const updateUserTaskById = async (userId: string, taskId: string, title: unknown): Promise<Task> => {
    if (typeof title !== 'string') {
        throw new AppError(400, 'Invalid title format.');
    }

    const trimmedTitle = title.trim();
    
    if (trimmedTitle.length < 1) {
        throw new AppError(400, 'Title is required');
    }
    
    const updatedTask = await updateTaskById(userId, taskId, trimmedTitle);

    if (!updatedTask) {
        throw new AppError(404, 'Task update failed.');
    }

    return updatedTask;
};

export const deleteUserTaskById = async (userId: string, taskId: string): Promise<void> => {
    const isTaskDeleted = await deleteTaskById(userId, taskId);

    if (!isTaskDeleted) {
        throw new AppError(404, 'Task not found.');
    }
};