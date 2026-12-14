import { NextFunction, Request, Response, Router } from 'express';
import { registerUser } from '../services/auth.service';

export const authRouter: Router = Router();

authRouter.post('/register', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const {email, password} = req.body;

        await registerUser(email, password);

        return res.status(201).json({
            success: true,
            message: 'Registration successful. Please login to continue.'
        });
    } catch(error) {
        next(error);
    }
})