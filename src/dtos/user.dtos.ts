import { type User } from "../models/user.model.js";

export interface CreateUserDTO extends Omit<User, 'id' | 'createdAt' | 'updatedAt'> {}
