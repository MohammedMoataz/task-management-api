import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
  UsePipes,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';
import { CurrentProject } from '../../common/decorators/current-project.decorator';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import { TasksService } from './tasks.service';
import { ProjectAccessGuard } from './guards/project-access.guard';
import { CreateTaskSchema, UpdateTaskSchema, TaskListQuerySchema } from './schemas/task.schema';
import { CreateTaskDto, UpdateTaskDto, TaskListQueryDto } from './dto/task.dto';
import { Project } from '../projects/entities/project.entity';
import {
  createTaskBodyExample,
  taskListResponseExample,
  taskResponseExample,
  updateTaskBodyExample,
} from './swagger/task.examples';

@ApiTags('Tasks')
@ApiBearerAuth()
@UseGuards(ProjectAccessGuard)
@Controller('projects/:projectId/tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  @UsePipes(new ZodValidationPipe(CreateTaskSchema))
  @ApiOperation({ summary: 'Create a task under a project' })
  @ApiParam({ name: 'projectId', type: String, example: '3fa85f64-5717-4562-b3fc-2c963f66afa6' })
  @ApiBody({
    type: CreateTaskDto,
    examples: {
      default: { summary: 'High priority task', value: createTaskBodyExample },
      minimal: { summary: 'Title only', value: { title: 'Write tests' } },
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Task created',
    schema: { example: taskResponseExample },
  })
  async create(
    @CurrentProject() project: Project,
    @Body() dto: CreateTaskDto,
  ) {
    return this.tasksService.create(project, dto);
  }

  @Get()
  @UsePipes(new ZodValidationPipe(TaskListQuerySchema))
  @ApiOperation({ summary: 'List tasks in a project' })
  @ApiParam({ name: 'projectId', type: String, example: '3fa85f64-5717-4562-b3fc-2c963f66afa6' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'sortBy', required: false, type: String, example: 'createdAt' })
  @ApiQuery({ name: 'order', required: false, type: String, example: 'desc' })
  @ApiQuery({ name: 'status', required: false, type: String, example: 'pending' })
  @ApiQuery({ name: 'priority', required: false, type: String, example: 'high' })
  @ApiResponse({
    status: 200,
    description: 'List of tasks',
    schema: { example: taskListResponseExample },
  })
  async findAll(
    @CurrentProject() project: Project,
    @Query() query: TaskListQueryDto,
  ) {
    return this.tasksService.findAll(project.id, query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a task by ID' })
  @ApiParam({ name: 'projectId', type: String, example: '3fa85f64-5717-4562-b3fc-2c963f66afa6' })
  @ApiParam({ name: 'id', type: String, example: 'b2c3d4e5-f6a7-8901-bcde-f12345678901' })
  @ApiResponse({
    status: 200,
    description: 'Task found',
    schema: { example: taskResponseExample },
  })
  @ApiResponse({ status: 404, description: 'Task not found' })
  async findOne(
    @CurrentProject() project: Project,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.tasksService.findOne(project.id, id);
  }

  @Patch(':id')
  @UsePipes(new ZodValidationPipe(UpdateTaskSchema))
  @ApiOperation({ summary: 'Update a task' })
  @ApiParam({ name: 'projectId', type: String, example: '3fa85f64-5717-4562-b3fc-2c963f66afa6' })
  @ApiParam({ name: 'id', type: String, example: 'b2c3d4e5-f6a7-8901-bcde-f12345678901' })
  @ApiBody({
    type: UpdateTaskDto,
    examples: {
      status: { summary: 'Update status', value: updateTaskBodyExample },
      dueDate: { summary: 'Set due date', value: { dueDate: '2026-08-15T00:00:00.000Z' } },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Task updated',
    schema: { example: { ...taskResponseExample, status: 'in_progress', priority: 'medium' } },
  })
  @ApiResponse({ status: 404, description: 'Task not found' })
  async update(
    @CurrentProject() project: Project,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateTaskDto,
  ) {
    return this.tasksService.update(project.id, id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a task' })
  @ApiParam({ name: 'projectId', type: String, example: '3fa85f64-5717-4562-b3fc-2c963f66afa6' })
  @ApiParam({ name: 'id', type: String, example: 'b2c3d4e5-f6a7-8901-bcde-f12345678901' })
  @ApiResponse({ status: 204, description: 'Task deleted' })
  @ApiResponse({ status: 404, description: 'Task not found' })
  async delete(
    @CurrentProject() project: Project,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    await this.tasksService.delete(project.id, id);
  }
}
