import { NextFunction, Request, Response, Router } from 'express';
import { loginUser, registerUser } from '../services/auth.service';
import { authenticate } from '../middlewares/auth.middleware';

export const authRouter: Router = Router();

authRouter.get('/me', authenticate, (req: Request, res: Response) => {
    return res.status(200).json({
        success: true,
        data: { 
            user: req.user    
        }
    });
});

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
});

authRouter.post('/login', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const {email, password} = req.body;

        const {accessToken} = await loginUser(email, password);

        return res.status(200).json({
            success: true,
            data: {accessToken}
        });
    } catch(error) {
        next(error);
    }
});