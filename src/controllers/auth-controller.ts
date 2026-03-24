import type { Request, Response, NextFunction } from 'express';
import type { User } from '../models/user.model.js';
import { authService } from '../global/global-vars.js';

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const {username, password} = req.body;
    const newUser: User = await authService.register({username, password});
    res.status(201).json({data: newUser, message: 'New user created!'});
  }
  catch (error) {
    next(error);
  }
}

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const {username, password} = req.body;
    const token: string = await authService.login({username, password});
    res.status(201).json({accesToken: token, message: 'Here is your access token!'});
  }
  catch (error) {
    next(error);
  }
}
