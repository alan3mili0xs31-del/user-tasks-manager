import type { Request, Response, NextFunction } from "express";
import type { UpdateUserDTO } from "../dtos/user.dtos.js";
import { userService } from "../global/global-vars.js";
import type { AuthRequest } from "../middlewares/auth.middleware.js";
import type { User } from "../models/user.model.js";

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
    const userId = req.user?.id as User['id'];
    const user = userService.getById(userId);
    res.status(200).json({data: user});
  }
  catch (error) {
    next(error);
  }
};

export const deleteUserController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = parseInt(req.params.userId as string);
    const wasDeleted = userService.delete(userId);
    res.status(200).json({data: wasDeleted});
  } catch (error) {
    next(error);
  }
}

export const updateUserController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = parseInt(req.params.userId as string);
    const data = req.body as UpdateUserDTO;
    const updApmt = userService.update(userId, data);
    res.status(201).json({data: updApmt});
  } catch (error) {
    next(error);
  }
}
