import { createZodDto } from 'nestjs-zod';
import {
  CreateProjectSchema,
  UpdateProjectSchema,
  ProjectListQuerySchema,
} from '../schemas/project.schema';

export class CreateProjectDto extends createZodDto(CreateProjectSchema) {}
export class UpdateProjectDto extends createZodDto(UpdateProjectSchema) {}
export class ProjectListQueryDto extends createZodDto(ProjectListQuerySchema) {}
