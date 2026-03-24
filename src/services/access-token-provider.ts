import jwt, { type JwtPayload } from 'jsonwebtoken';
import { type CreateUserDTO } from '../dtos/user.dtos.js';
import envConfig from '../config/config.js';
import type { User } from '../models/user.model.js';

/*
interface TokenConfig {
  secret: string,
  expiresIn: string
};
*/
export class AccessTokenProvider {
  generateToken(payload: User) {
    return new Promise<string>((resolve, reject) => {
      jwt.sign(payload, envConfig.secret, { expiresIn: '1h', algorithm: 'HS256'}, (err, token) => {
        if (err !== null)
          reject(err);
        resolve(token as string);
      });
    })
  }
  /*
  decodeToken(token: string) {
    return new Promise<JwtPayload>((resolve, reject) => {
      jwt.verify(token, envConfig.secret, (err, decoded) => {
        if (err !== null)
          reject(err);
        resolve(decoded as JwtPayload);
      });
    })
  }*/
  decodeToken(token: string) {
    return jwt.verify(token, envConfig.secret);
  }
}
