import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindOptionsWhere } from 'typeorm';
import { Task, TaskStatus, TaskPriority } from './entities/task.entity';
import { Project, ProjectStatus } from '../projects/entities/project.entity';
import { CreateTaskDto, UpdateTaskDto } from './schemas/task.schema';
import { buildPaginationParams, paginate, PaginatedResult } from '../../common/dto/pagination-query.dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>,
  ) {}

  async create(project: Project, dto: CreateTaskDto): Promise<Task> {
    if (project.status === ProjectStatus.ARCHIVED) {
      throw new BadRequestException('Cannot add tasks to an archived project');
    }

    const task = this.taskRepository.create({
      ...dto,
      projectId: project.id,
    });

    return this.taskRepository.save(task);
  }

  async findAll(
    projectId: string,
    filters: {
      page?: number;
      limit?: number;
      sortBy?: string;
      order?: 'asc' | 'desc';
      status?: TaskStatus;
      priority?: TaskPriority;
    },
  ): Promise<PaginatedResult<Task>> {
    const { page, limit, skip } = buildPaginationParams(filters);

    const where: FindOptionsWhere<Task> = { projectId };
    if (filters.status) where.status = filters.status;
    if (filters.priority) where.priority = filters.priority;

    const [items, total] = await this.taskRepository.findAndCount({
      where,
      order: { [filters.sortBy || 'createdAt']: filters.order || 'desc' },
      skip,
      take: limit,
    });

    return paginate(items, total, page, limit);
  }

  async findOne(projectId: string, taskId: string): Promise<Task> {
    const task = await this.taskRepository.findOne({
      where: { id: taskId, projectId },
    });

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    return task;
  }

  async update(projectId: string, taskId: string, dto: UpdateTaskDto): Promise<Task> {
    const task = await this.findOne(projectId, taskId);
    Object.assign(task, dto);
    return this.taskRepository.save(task);
  }

  async delete(projectId: string, taskId: string): Promise<void> {
    const task = await this.findOne(projectId, taskId);
    await this.taskRepository.remove(task);
  }
}
