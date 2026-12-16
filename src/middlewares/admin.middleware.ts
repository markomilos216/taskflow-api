import { NextFunction, Request, Response } from "express";
import { AppError } from "../errors/AppError";
import { USER_ROLES } from "../constants/roles.constants";

export const requireAdmin = (req: Request, res: Response, next: NextFunction): void => {
    const role = req.user?.role;

    if (role !== USER_ROLES.ADMIN) {
        next(new AppError(403, 'You are not allowed to perform this action.'));
        return;
    }

    next();
}