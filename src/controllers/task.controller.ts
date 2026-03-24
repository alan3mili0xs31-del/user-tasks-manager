import type { Request, Response, NextFunction } from "express";
import type { CreateTaskDTO, GetTaskDTO, UpdateTaskDTO } from "../dtos/task.dtos.js";
import { taskService } from "../global/global-vars.js";
import type { AuthRequest } from "../middlewares/auth.middleware.js";
import type { User } from "../models/user.model.js";

export const getTasksController = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.user?.id as User['id'];
    const tasks = taskService.getAllByUserId(userId);
    res.status(200).json({data: tasks, message: "Here's your list of tasks"});
  }
  catch (error) {
    next(error);
  }
}

export const getTaskController = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const taskId = parseInt(req.params.taskId as string);
    const userId = req.user?.id ?? -1;
    taskService.belongsToUser(taskId, userId);
    const task = taskService.getById(taskId);
    res.status(200).json({data: task, message: "Here's your task's details"});
  }
  catch (error) {
    next(error);
  }
};

export const createTaskController = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const {title, description} = req.body as CreateTaskDTO;
    const userId = req.user?.id ?? -1;
    const task = taskService.create({title, description, userId});
    res.status(201).json({data: task, message: "New task created"});
  }
  catch (error) {
    next(error);
  }
};

export const deleteTaskController = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const taskId = parseInt(req.params.taskId as string);
    const userId = req.user?.id ?? -1;
    taskService.belongsToUser(taskId, userId);
    const wasDeleted = taskService.delete(taskId);
    res.status(200).json({data: wasDeleted});
  } catch (error) {
    next(error);
  }
}

export const updateTaskController = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const taskId = parseInt(req.params.taskId as string);
    const data = req.body as UpdateTaskDTO;
    const userId = req.user?.id ?? -1;
    taskService.belongsToUser(taskId, userId);
    const updApmt = taskService.update(taskId, data);
    res.status(201).json({data: updApmt, messasge: "Task updated!"});
  } catch (error) {
    next(error);
  }
}

