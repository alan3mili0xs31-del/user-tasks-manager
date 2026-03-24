import { Router, json } from 'express';
import type { Request, Response, NextFunction } from 'express';
import authRouter from './auth.router.js';
import taskRouter from './task.router.js';
import userRouter from './user.router.js';

// Router in which i'll model home route
const mainRouter = Router();

mainRouter.use(json());

mainRouter.get('/', (req: Request, res: Response) => {
  res.send('<h1>Welcome to home!</h1>');
});

mainRouter.use('/auth', authRouter);
mainRouter.use('/tasks', taskRouter);
mainRouter.use('/users', userRouter);

export default mainRouter;
