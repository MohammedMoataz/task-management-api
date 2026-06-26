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
  ParseUUIDPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery, ApiBody } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import { ProjectsService } from './projects.service';
import { CreateProjectSchema, UpdateProjectSchema, ProjectListQuerySchema } from './schemas/project.schema';
import { CreateProjectDto, UpdateProjectDto, ProjectListQueryDto } from './dto/project.dto';
import { UserRole } from '../users/entities/user.entity';
import {
  createProjectBodyExample,
  projectListResponseExample,
  projectResponseExample,
  updateProjectBodyExample,
} from './swagger/project.examples';

@ApiTags('Projects')
@ApiBearerAuth()
@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Post()
  @UsePipes(new ZodValidationPipe(CreateProjectSchema))
  @ApiOperation({ summary: 'Create a new project' })
  @ApiBody({
    type: CreateProjectDto,
    examples: {
      default: { summary: 'Active project', value: createProjectBodyExample },
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Project created',
    schema: { example: projectResponseExample },
  })
  async create(
    @CurrentUser() user: { id: string },
    @Body() dto: CreateProjectDto,
  ) {
    return this.projectsService.create(user.id, dto);
  }

  @Get()
  @UsePipes(new ZodValidationPipe(ProjectListQuerySchema))
  @ApiOperation({ summary: 'List projects' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'sortBy', required: false, type: String, example: 'createdAt' })
  @ApiQuery({ name: 'order', required: false, type: String, example: 'desc' })
  @ApiQuery({ name: 'status', required: false, type: String, example: 'active' })
  @ApiResponse({
    status: 200,
    description: 'List of projects',
    schema: { example: projectListResponseExample },
  })
  async findAll(
    @CurrentUser() user: { id: string; role: UserRole },
    @Query() query: ProjectListQueryDto,
  ) {
    return this.projectsService.findAll(user.id, user.role, query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a project by ID' })
  @ApiResponse({
    status: 200,
    description: 'Project found',
    schema: { example: projectResponseExample },
  })
  @ApiResponse({ status: 404, description: 'Project not found' })
  async findOne(
    @CurrentUser() user: { id: string; role: UserRole },
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.projectsService.findOne(user.id, user.role, id);
  }

  @Patch(':id')
  @UsePipes(new ZodValidationPipe(UpdateProjectSchema))
  @ApiOperation({ summary: 'Update a project' })
  @ApiBody({
    type: UpdateProjectDto,
    examples: {
      default: { summary: 'Update title and status', value: updateProjectBodyExample },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Project updated',
    schema: { example: { ...projectResponseExample, title: 'Website Redesign v2', status: 'completed' } },
  })
  @ApiResponse({ status: 404, description: 'Project not found' })
  async update(
    @CurrentUser() user: { id: string; role: UserRole },
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateProjectDto,
  ) {
    return this.projectsService.update(user.id, user.role, id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a project' })
  @ApiResponse({ status: 204, description: 'Project deleted' })
  @ApiResponse({ status: 404, description: 'Project not found' })
  async delete(
    @CurrentUser() user: { id: string; role: UserRole },
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    await this.projectsService.delete(user.id, user.role, id);
  }
}
