import type { CreateUserDTO, GetUserDetailsDTO, UpdateUserDTO } from "../dtos/user.dtos.js";
import UserException from "../exceptions/user.exception.js";
// import type { GetUserDTO } from "../dtos/user.dtos.js";
// import type { UpdateUserDTO } from "../dtos/user.dtos.js";
// import { type User } from "../models/user.model.js";
import type { IUserRepo } from "../interfaces/user-repo.interface.js";
import type { User } from "../models/user.model.js";
import { PasswordHasher } from "./password-hashing.service.js";

export class UserService {
  private passwordHasher = new PasswordHasher();
  constructor (
    private readonly _userRepo: IUserRepo
  ) {}

  getAll() {
    return this._userRepo.getAll();
  }

  getById(id: User['id']) {
    const match = this.findUser(id);
    return match as GetUserDetailsDTO;
  }

  delete(id: User['id']) {
    return this._userRepo.delete(id);
  }

  async update(id: number, changes: UpdateUserDTO) {
    let user = this.findUser(id);
    const updated: User = {
      ...user,
      ...(changes.username !== undefined && { username: changes.username }),
      ...(changes.password !== undefined && { password: await this.passwordHasher.hash(changes.password) }),
      updatedAt: new Date()};
    return this._userRepo.update(updated);
  }

  private findUser(id: number){
    const match = this._userRepo.getById(id);
    if (match === undefined)
      throw new UserException('User not found.', 404);
    return match as User;
  }
}
