import { type Base } from './base.model.js';

export interface User extends Base{
  username: string,
  password: string
}
