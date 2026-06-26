import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindOptionsWhere } from 'typeorm';
import { Project, ProjectStatus } from './entities/project.entity';
import { UserRole } from '../users/entities/user.entity';
import { CreateProjectDto, UpdateProjectDto } from './schemas/project.schema';
import { buildPaginationParams, paginate, PaginatedResult } from '../../common/dto/pagination-query.dto';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(Project)
    private readonly projectRepository: Repository<Project>,
  ) {}

  async create(userId: string, dto: CreateProjectDto): Promise<Project> {
    const project = this.projectRepository.create({
      ...dto,
      ownerId: userId,
    });
    return this.projectRepository.save(project);
  }

  async findAll(
    userId: string,
    userRole: UserRole,
    filters: { page?: number; limit?: number; sortBy?: string; order?: 'asc' | 'desc'; status?: ProjectStatus },
  ): Promise<PaginatedResult<Project>> {
    const { page, limit, skip } = buildPaginationParams(filters);

    const where: FindOptionsWhere<Project> = {};
    if (userRole !== UserRole.ADMIN) {
      where.ownerId = userId;
    }
    if (filters.status) {
      where.status = filters.status;
    }

    const [items, total] = await this.projectRepository.findAndCount({
      where,
      order: { [filters.sortBy || 'createdAt']: filters.order || 'desc' },
      skip,
      take: limit,
    });

    return paginate(items, total, page, limit);
  }

  async findOne(userId: string, userRole: UserRole, projectId: string): Promise<Project> {
    const project = await this.projectRepository.findOne({
      where: { id: projectId },
      relations: ['tasks'],
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    if (userRole !== UserRole.ADMIN && project.ownerId !== userId) {
      throw new NotFoundException('Project not found');
    }

    return project;
  }

  async update(
    userId: string,
    userRole: UserRole,
    projectId: string,
    dto: UpdateProjectDto,
  ): Promise<Project> {
    const project = await this.findOne(userId, userRole, projectId);
    Object.assign(project, dto);
    return this.projectRepository.save(project);
  }

  async delete(userId: string, userRole: UserRole, projectId: string): Promise<void> {
    const project = await this.findOne(userId, userRole, projectId);
    await this.projectRepository.remove(project);
  }


}
