import {Router} from 'express';
import {
  getTasksController,
  getTaskController,
  deleteTaskController,
  updateTaskController,
  createTaskController
} from '../controllers/task.controller.js';
import {json} from 'express';
import auth from '../middlewares/auth.middleware.js';

const taskRouter = Router();

taskRouter.use(auth);
taskRouter.use(json());


taskRouter.route('/')
.get(getTasksController)
.post(createTaskController);

taskRouter.route('/:taskId')
.get(getTaskController)
.patch(updateTaskController)
.delete(deleteTaskController);

export default taskRouter;
