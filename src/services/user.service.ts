import type { CreateUserDTO, GetUserDetailsDTO, UpdateUserDTO } from "../dtos/user.dtos.js";
// import type { GetUserDTO } from "../dtos/user.dtos.js";
// import type { UpdateUserDTO } from "../dtos/user.dtos.js";
// import { type User } from "../models/user.model.js";
import type { IUserRepo } from "../interfaces/user-repo.interface.js";
import type { User } from "../models/user.model.js";

export class UserService {
  constructor (
    private readonly _userRepo: IUserRepo
  ) {}

  getAll() {
    return this._userRepo.getAll();
  }

  getById(id: User['id']) {
    const match = this._userRepo.getById(id);
    if (match === undefined)
      throw new Error('User not found.');
    return match;
  }

  delete(id: User['id']) {
    return this._userRepo.delete(id);
  }

  update(id: number, changes: UpdateUserDTO) {
    let user = this.getById(id);
    const updated: User = {...user, ...changes, updatedAt: new Date()};
    return this._userRepo.update(updated);
  }
}
