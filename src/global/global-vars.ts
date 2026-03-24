import { TaskMemoryRepo } from "../repositories/task.repo.js";
import { UserMemoryRepo } from "../repositories/user.repo.js";
import { AccessTokenProvider } from "../services/access-token-provider.js";
import { TaskService } from "../services/task.service.js";
import { AuthService } from "../services/auth.service.js";
import { UserService } from "../services/user.service.js";

const userRepo = new UserMemoryRepo();

export const authService = new AuthService(userRepo);
export const userService = new UserService(userRepo);
export const accessTokenProvider = new AccessTokenProvider();
export const taskService = new TaskService(new TaskMemoryRepo());

