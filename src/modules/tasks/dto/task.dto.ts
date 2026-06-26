import { createZodDto } from 'nestjs-zod';
import {
  CreateTaskSchema,
  UpdateTaskSchema,
  TaskListQuerySchema,
} from '../schemas/task.schema';

export class CreateTaskDto extends createZodDto(CreateTaskSchema) {}
export class UpdateTaskDto extends createZodDto(UpdateTaskSchema) {}
export class TaskListQueryDto extends createZodDto(TaskListQuerySchema) {}
