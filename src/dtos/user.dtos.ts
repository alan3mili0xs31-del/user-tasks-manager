import { type User } from "../models/user.model.js";

export interface CreateUserDTO extends Readonly<Omit<User, 'id' | 'createdAt' | 'updatedAt'>> {}

export interface UpdateUserDTO extends Partial<CreateUserDTO>{};

export interface GetUserDetailsDTO extends Readonly<Omit<User, 'password'>>{}
