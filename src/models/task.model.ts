import type { Base } from "./base.model.js"
import type { User } from "./user.model.js"

export enum TaskStatus {
  PENDING = 'pending',
  CANCELLED = 'cancelled',
  COMPLETED = 'completed'
}

export interface Task extends Base{
  title: string,
  description: string,
  user: User,
  status: TaskStatus
}
