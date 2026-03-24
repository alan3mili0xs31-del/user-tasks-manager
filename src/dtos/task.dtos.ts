import type { Task, TaskStatus } from "../models/task.model.js";
import type { User } from "../models/user.model.js";

export interface CreateTaskDTO
  extends Readonly<Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'user' | 'status'>>{
    readonly userId: User['id']
  }

export interface GetTaskDTO
  extends Readonly<Omit<Task, 'createdAt' | 'updatedAt' | 'user'>>{
    readonly user?: User
}

export interface UpdateTaskDTO extends Partial<Omit<CreateTaskDTO, 'userId'>>{
  readonly status: TaskStatus
}


