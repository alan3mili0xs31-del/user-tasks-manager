import { type User, UserModelSchema } from "../models/user.model.js";
import * as z from 'zod';

/*
export interface CreateUserDTO extends Readonly<Omit<User, 'id' | 'createdAt' | 'updatedAt'>> {}

export type UpdateUserDTO = Partial<CreateUserDTO>;

export interface GetUserDetailsDTO extends Readonly<Omit<User, 'password'>>{}
*/

export const CreateUserDTOSchema = UserModelSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true
});
export interface CreateUserDTO extends z.infer<typeof CreateUserDTOSchema>{};

/*
export const GetUserDetailsDTOSchema = UserModelSchema.omit({
  password: true
});
export interface GetUserDetailsDTO extends z.infer<typeof GetUserDetailsDTOSchema>{};
*/
export const GetUserSchema = z.object({
  id: z.coerce.number<string>().min(1)
});

export interface GetUserDetailsDTO extends Omit<User, 'password'>{};

export const AuthUserDTOSchema = UserModelSchema.pick({
  username: true,
  id: true
});
export interface AuthUserDTO extends z.infer<typeof AuthUserDTOSchema>{};


export const UpdateUserDTOSchema = CreateUserDTOSchema.partial();
export type UpdateUserDTO = z.infer<typeof UpdateUserDTOSchema>; 









