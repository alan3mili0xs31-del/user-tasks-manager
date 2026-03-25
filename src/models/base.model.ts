import * as z from 'zod';

export const BaseModelSchema = z.object({
  id: z.number().min(1),
  createdAt: z.date(),
  updatedAt: z.date()
});

export interface BaseModel extends z.infer<typeof BaseModelSchema>{};

