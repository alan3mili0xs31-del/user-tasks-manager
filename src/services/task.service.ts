import type { CreateTaskDTO } from "../dtos/task.dtos.js";
import type { GetTaskDTO } from "../dtos/task.dtos.js";
import type { UpdateTaskDTO } from "../dtos/task.dtos.js";
import { TaskStatus, type Task } from "../models/task.model.js";
import type { ITaskRepo } from "../interfaces/task-repo.interface.js";
import type { User } from "../models/user.model.js";
import { userService } from "../global/global-vars.js";
import TaskException from "../exceptions/task.exception.js";

export class TaskService {
  constructor (
    private readonly _taskRepo: ITaskRepo,
  ) {}

  create(dto: CreateTaskDTO) {
    const user = userService.getById(dto.userId);
    const newTask: Task = {
      id: this._taskRepo.getNextId(),
      title: dto.title,
      description: dto.description,
      user,
      status: TaskStatus.PENDING,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    return this._taskRepo.save(newTask);
  }

  getAllByUserId(userId: User['id']): GetTaskDTO[] {
    const tasks = this._taskRepo.findAll(userId);
    const tasksMapped: GetTaskDTO[] = tasks.map(
      appo => ({id: appo.id, title: appo.title, description: appo.description, status: appo.status}));
    return tasksMapped;
  }

  getById(id: Task['id']) {
    const task = this._taskRepo.find(id);
    return task as GetTaskDTO;
  }

  delete(id: Task['id']) {
    return this._taskRepo.delete(id);
  }

  update(id: Task['id'], changes: UpdateTaskDTO) {
    let task = this.findTask(id);
    const updated: Task = {
      ...task,
      ...(changes.description !== undefined && { description: changes.description }),
      ...(changes.status !== undefined && { status: changes.status }),
      ...(changes.title !== undefined && { title: changes.title }),
      updatedAt: new Date()};
    return this._taskRepo.update(updated);
  }

  belongsToUser(taskId: Task['id'], userId: User['id']) {
    const task = this.findTask(taskId);
    if (task.user.id !== userId)
      throw new TaskException('This task does not belongs to specified user.', 403);
  }

  private findTask(id: number){
    const task = this._taskRepo.find(id);
    if (task === undefined)
      throw new TaskException('Task not found.', 404);
    return task;
  }
}
