import type { Request, Response, NextFunction } from "express";
import { accessTokenProvider } from "../global/global-vars.js";
import type { JwtPayload } from "jsonwebtoken";
import type { User } from "../models/user.model.js";

export interface AuthRequest extends Request {
  user?: AuthUser;
}

export interface AuthUser extends Pick<User, 'id' | 'username'>{}

const auth = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({error: 'Unauthorized user.'});
    return;
  }

  const token = authHeader.split(' ')[1] as string;
  console.log(token);

  try {
    // throw an error if it is not valid
    console.log('Hello');
    const decoded = accessTokenProvider.decodeToken(token) as AuthUser;
    console.log(decoded);
    req.user = {
      id: decoded['id'],
      username: decoded['username']
    };

    next();
  }
  catch (error) {
    res.status(401).json({error: 'Invalid access token.'});
  }
}

export default auth;
