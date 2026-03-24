import type { Task } from "../models/task.model.js";
import type { User } from "../models/user.model.js";

export interface ITaskRepo {
  save(appointment: Task): Task;
  find(id: Task['id']): Task | undefined
  findAll(userId: User['id']): Task[];
  update(changes: Task): Task;
  delete(id: number): boolean;
  getNextId(): number;
}
