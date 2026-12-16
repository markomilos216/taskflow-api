import { NextFunction, Request, Response } from "express";
import { AppError } from "../errors/AppError";
import { verifyAccessToken } from "../lib/jwt";

export const authenticate = (req: Request, res: Response, next: NextFunction): void => {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith('Bearer ')) {
        next(new AppError(401, 'Access token is required'));
        return;
    }

    const token = authHeader?.split(' ')[1];

    if (!token) {
        next(new AppError(401, 'Access token is required'));
        return;
    }
    req.user = verifyAccessToken(token);

    next();
}