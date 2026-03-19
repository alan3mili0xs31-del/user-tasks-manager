import { UserMemoryRepo } from "../repositories/user.repo.js";
import { UserService } from "../services/user.service.js";

export const userService = new UserService(new UserMemoryRepo());

