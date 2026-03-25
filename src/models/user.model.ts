import {BaseModelSchema} from './base.model.js';
import * as z from 'zod';

export enum Role {
  ADMIN = 'admin',
  CUSTOMER = 'customer'
}

export const UserModelSchema = BaseModelSchema.safeExtend({
  username: z.string().trim().min(1).max(100),
  password: z.string().trim().min(6).max(20),
});

export interface User extends z.infer<typeof UserModelSchema>{}
