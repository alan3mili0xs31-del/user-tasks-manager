import { Router, json } from 'express';
import type { Request, Response, NextFunction } from 'express';
import authRouter from './auth.router.js';

// Router in which i'll model home route
const mainRouter = Router();

mainRouter.use(json());

mainRouter.get('/', (req: Request, res: Response) => {
  res.send('<h1>Welcome to home!</h1>');
});

mainRouter.use('/auth', authRouter);

export default mainRouter;
