import { Router, json } from 'express';
import type { Request, Response, NextFunction } from 'express';
import authRouter from './auth.router.js';
import taskRouter from './task.router.js';
import userRouter from './user.router.js';
import {customAppErrorHandler, errorHandler, zodErrorHandler} from './../middlewares/error-handler.middleware.js';

// Router in which i'll model home route
const mainRouter = Router();

mainRouter.use(json());


mainRouter.get('/', (req: Request, res: Response) => {
  res.send('<h1>Welcome to home!</h1>');
});

mainRouter.use('/auth', authRouter);
mainRouter.use('/tasks', taskRouter);
mainRouter.use('/users', userRouter);

// error handlers must be stacked into express middleware stack at last of other middlewares
mainRouter.use(zodErrorHandler);
mainRouter.use(customAppErrorHandler);

export default mainRouter;
