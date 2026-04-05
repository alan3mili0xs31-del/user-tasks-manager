import {Router} from 'express';
import { getUsersController, getUserController, deleteUserController, updateUserController } from '../controllers/user.controller.js';
import {json} from 'express';
import auth from '../middlewares/auth.middleware.js';
import {customAppErrorHandler} from './../middlewares/error-handler.middleware.js';

const userRouter = Router();

userRouter.use(auth);
userRouter.use(json());

userRouter.route('/')
.get(getUsersController)
.patch(updateUserController);

userRouter.route('/profile')
.get(getUserController);

export default userRouter;
