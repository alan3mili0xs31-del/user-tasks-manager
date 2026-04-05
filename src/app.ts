import express from 'express';
import type {Request, Response} from 'express';
import mainRouter from './routers/main.router.js';
import {errorHandler} from './middlewares/error-handler.middleware.js';

const app = express();

app.use(express.json());

app.get('/', (req: Request, res: Response) => res.json({status: 'API is okay'}));

app.use('/api/v1', mainRouter);

mainRouter.use(errorHandler);

export default app;
