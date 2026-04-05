import type { CreateUserDTO } from '../dtos/user.dtos.js';
import UnauthorizedException from '../exceptions/auth.exception.js';
import { type IUserRepo } from '../interfaces/user-repo.interface.js';
import { type User } from '../models/user.model.js';
import { AccessTokenProvider } from './access-token-provider.js';
import { PasswordHasher } from './password-hashing.service.js';

export class AuthService {
  private passwordHasher = new PasswordHasher();
  private accessTokenProvider = new AccessTokenProvider();
  constructor(
    private readonly userRepo: IUserRepo
  ) {}

  async register(dto: CreateUserDTO) {
    await this.validateUserNotRegistredYet(dto.username);
    const hashedPassword = await this.passwordHasher.hash(dto.password);
    const newUser: User = {
      id: this.userRepo.getNextId(),
      username: dto.username,
      password: hashedPassword,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    return this.userRepo.save(newUser);
  }

  async login(dto: CreateUserDTO) {
    const match = await this.find(dto.username);
    await this.verifyPassword(dto.password, match.password);
    const token = await this.accessTokenProvider.generateToken(match);
    return token;
  }

  private async find(username: string) {
    const match = this.userRepo.find(username);
    if (match === undefined)
      throw new UnauthorizedException('Username or password do not match.', 401);
    return match as User;
  }

  private async verifyPassword(password: string, hash: string) {
    const doesMatch = await this.passwordHasher.verify(password, hash);
    if (!doesMatch)
      throw new UnauthorizedException('Username or password do not match.', 401);
  }

  private async validateUserNotRegistredYet(username: string) {
    const match = this.userRepo.find(username);
    if (match !== undefined)
      throw new UnauthorizedException('Username provided is already in use.', 409);
  }
}
