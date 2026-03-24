import {TaskStatus, type Task } from "../models/task.model.js";
import type { ITaskRepo } from "../interfaces/task-repo.interface.js";
import type { User } from "../models/user.model.js";
import data from './task.js';

export class TaskMemoryRepo implements ITaskRepo {
  private _tasks: Task[] = data.map((a) => ({...a, status: a.status as TaskStatus}));
  private _currId: number = this._tasks.length;

  save(task: Task): Task {
    this._tasks.push(task);
    ++this._currId;
    return task;
  }

  findAll(userId: User['id']): Task[] {
    return this._tasks.filter(task => task.user.id === userId);
  }

  find(id: Task['id']): Task | undefined {
    return this._tasks.find(task => task.id === id);
  }

  delete(id: Task['id']) {
    const wasDeleted = this.find(id) !== undefined;
    this._tasks = this._tasks.filter(task => task.id !== id);
    return wasDeleted;
  }

  update(changed: Task) {
    const taskId = this._tasks.findIndex(task => changed.id === task.id);
    this._tasks[taskId] = changed;
    return this._tasks[taskId];
  }

  getNextId() {
    return this._currId + 1;
  }
}
