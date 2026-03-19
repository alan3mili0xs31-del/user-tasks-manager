import type { User } from "../models/user.model.js";

export interface IUserRepo {
  save(user: User): User;
  getAll(): User[];
  find(username: string): User | undefined;
  update(changes: User): User;
  delete(id: number): boolean;
  getNextId(): number;
}
