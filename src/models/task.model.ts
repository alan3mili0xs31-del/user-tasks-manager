import type { BaseModel } from "./base.model.js"
import type { User } from "./user.model.js";
import {BaseModelSchema} from './base.model.js';
import {UserModelSchema} from './user.model.js';
import * as z from 'zod';

export enum TaskStatus {
  PENDING = 'pending',
  CANCELLED = 'cancelled',
  COMPLETED = 'completed'
}

export const TaskModelSchema = BaseModelSchema.extend({
  title: z.string().trim().min(1).max(100),
  description: z.string().trim().min(1).max(200),
  user: UserModelSchema.omit({password: true}),
  status: z.enum(TaskStatus)
});

export interface Task extends z.infer<typeof TaskModelSchema>{};
