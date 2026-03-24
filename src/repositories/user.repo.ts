import type { IUserRepo } from '../interfaces/user-repo.interface.js';
import { type User } from '../models/user.model.js';

export class UserMemoryRepo implements IUserRepo  {
  private users: User[] = [];
  private currId = this.users.length;

  save(newUser: User) {
    this.users.push(newUser);
    ++this.currId;
    console.log('list of users', this.users);
    return newUser;
  }

  getAll() {
    return this.users;
  }

  find(username: string) {
    return this.users.find(user => user.username === username);
  }

  getById(id: number) {
    return this.users.find(user => user.id === id);
  }

  update(changes: User) {
    const userIndex = this.users.findIndex(user => user.id === changes.id);
    this.users[userIndex] = changes;
    return changes;
  }

  delete(id: number) {
    const wasDeleted = this.users.find(user => user.id === id) !== undefined;
    this.users = this.users.filter(user => user.id !== id);
    return wasDeleted;
  }

  getNextId(): number {
    return this.currId + 1;
  }
}
