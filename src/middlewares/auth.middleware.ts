import type { Request, Response, NextFunction } from "express";
import { accessTokenProvider } from "../global/global-vars.js";
import type { JwtPayload } from "jsonwebtoken";
import {AuthUserDTOSchema, type AuthUserDTO} from '../dtos/user.dtos.js';

export interface AuthRequest extends Request {
  user?: AuthUserDTO;
}

const auth = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({error: 'Unauthorized user.'});
    return;
  }

  const token = authHeader.split(' ')[1] as string;

  try {
    // throw an error if it is not valid
    const decoded = accessTokenProvider.decodeToken(token);
    console.log(decoded);
    const parsed = AuthUserDTOSchema.parse(decoded);
    req.user = parsed;
    next();
  }
  catch (error) {
    res.status(401).json(error/*{error: 'Invalid access token.'}*/);
  }
}

export default auth;
