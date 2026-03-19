import { Router, json } from 'express';
import { register, login } from '../controllers/user-controller.js';

// Router in which i'll model home route
const authRouter = Router();

authRouter.use(json());

authRouter.post('/registration', register);
authRouter.post('/login', login);

export default authRouter;
