import type { Request, Response, NextFunction } from "express";
import { UpdateUserDTOSchema } from "../dtos/user.dtos.js";
import { userService } from "../global/global-vars.js";
import type { AuthRequest } from "../middlewares/auth.middleware.js";
import {GetUserSchema} from '../dtos/user.dtos.js';

export const getUsersController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = userService.getAll();
    res.status(200).json({data: users});
  }
  catch (error) {
    next(error);
  }
};

export const getUserController = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = GetUserSchema.parse(req.user).id;
    const user = userService.getById(userId);
    res.status(200).json({data: user});
  }
  catch (error) {
    next(error);
  }
};

export const deleteUserController = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = GetUserSchema.parse(req.user).id;
    const wasDeleted = userService.delete(userId);
    res.status(200).json({data: wasDeleted});
  } catch (error) {
    next(error);
  }
}

export const updateUserController = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try { 
    const userId = GetUserSchema.parse(req.user).id;
    const changes = UpdateUserDTOSchema.parse(req.body);
    const updApmt = await userService.update(userId, changes);
    res.status(201).json({data: updApmt});
  } catch (error) {
    next(error);
  }
}
