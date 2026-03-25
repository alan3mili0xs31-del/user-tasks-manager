import type { Task, TaskStatus } from "../models/task.model.js";
import { UserModelSchema } from "../models/user.model.js";
import * as z from 'zod';
import {TaskModelSchema} from '../models/task.model.js';

export const CreateTaskDTOSchema = TaskModelSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  user: true,
  status: true
}).extend({
  userId: UserModelSchema.shape.id.readonly()
});

export interface CreateTaskDTO extends z.infer<typeof CreateTaskDTOSchema>{};
/*
export const GetTaskDTOSchema = TaskModelSchema.omit({
  user: true,
  createdAt: true,
  updatedAt: true
});
*/
export const GetTaskSchema = z.object({
  taskId: z.coerce.number<string>().min(1)
});

export interface GetTaskDTO extends Omit<Task, 'createdAt' | 'updatedAt' | 'user'>{};

export const UpdateTaskDTOSchema = CreateTaskDTOSchema.omit({
  userId: true
}).extend({
  status: TaskModelSchema.shape.status
}).partial();

export interface UpdateTaskDTO extends z.infer<typeof UpdateTaskDTOSchema>{};