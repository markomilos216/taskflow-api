import { NextFunction, Request, Response } from "express";
import { logger } from "../config/logger";

export const errorHandler = (
    err: Error, 
    req: Request, 
    res: Response, 
    next: NextFunction
) => {
    logger.error({err}, 'Unhandled error');

    res.status(500).json({
        success: false,
        message: 'Internal server error'
    });
}