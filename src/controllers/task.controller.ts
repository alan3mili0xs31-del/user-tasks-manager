import type { Request, Response, NextFunction } from "express";
import { taskService } from "../global/global-vars.js";
import type { AuthRequest } from "../middlewares/auth.middleware.js";
import { CreateTaskDTOSchema, GetTaskSchema, UpdateTaskDTOSchema } from '../dtos/task.dtos.js';
import { GetUserSchema } from "../dtos/user.dtos.js";

export const getTasksController = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = GetUserSchema.parse(req.user).id;
    const tasks = taskService.getAllByUserId(userId);
    res.status(200).json({data: tasks, message: "Here's your list of tasks"});
  }
  catch (error) {
    next(error);
  }
}

export const getTaskController = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    // validated by zod schema
    const { taskId } = GetTaskSchema.parse(req.params);
    const userId = GetUserSchema.parse(req.user).id;
    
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
    const userId = GetUserSchema.parse(req.user).id;
    const parsed = CreateTaskDTOSchema.parse({...req.body, userId});

    const task = taskService.create(parsed);
    res.status(201).json({data: task, message: "New task created"});
  }
  catch (error) {
    next(error);
  }
};

export const deleteTaskController = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { taskId } = GetTaskSchema.parse(req.params);
    const userId = GetUserSchema.parse(req.user).id;

    taskService.belongsToUser(taskId, userId);

    const wasDeleted = taskService.delete(taskId);
    res.status(200).json({data: wasDeleted});
  } catch (error) {
    next(error);
  }
}

export const updateTaskController = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { taskId } = GetTaskSchema.parse(req.params);
    const userId = GetUserSchema.parse(req.user).id;
    
    taskService.belongsToUser(taskId, userId);
    const parsed = UpdateTaskDTOSchema.parse(req.body);
    
    const updApmt = taskService.update(taskId, parsed);
    res.status(201).json({data: updApmt, messasge: "Task updated!"});
  } catch (error) {
    next(error);
  }
}

