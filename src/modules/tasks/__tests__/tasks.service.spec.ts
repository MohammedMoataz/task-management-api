import { Test } from '@nestjs/testing';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';
import { TasksService } from '../tasks.service';
import { Task, TaskStatus, TaskPriority } from '../entities/task.entity';
import { Project, ProjectStatus } from '../../projects/entities/project.entity';

const mockRepo = {
  create: jest.fn(),
  save: jest.fn(),
  findOne: jest.fn(),
  findAndCount: jest.fn(),
  remove: jest.fn(),
};

const mockProject = {
  id: 'p1',
  title: 'Test Project',
  description: null,
  status: ProjectStatus.ACTIVE,
  ownerId: 'u1',
} as Project;

describe('TasksService', () => {
  let service: TasksService;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        TasksService,
        { provide: getRepositoryToken(Task), useValue: mockRepo },
      ],
    }).compile();

    service = module.get<TasksService>(TasksService);
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('should create a task under project', async () => {
      const task = { id: 't1', title: 'Task', status: TaskStatus.PENDING, projectId: 'p1' } as Task;
      mockRepo.create.mockReturnValue(task);
      mockRepo.save.mockResolvedValue(task);

      const result = await service.create(mockProject, { title: 'Task' });
      expect(result.title).toBe('Task');
    });

    it('should throw BadRequestException for archived project', async () => {
      const archivedProject = { ...mockProject, status: ProjectStatus.ARCHIVED } as Project;

      await expect(service.create(archivedProject, { title: 'Task' })).rejects.toThrow(BadRequestException);
    });
  });

  describe('findAll', () => {
    it('should return paginated tasks with filters', async () => {
      const tasks = [{ id: 't1', title: 'Task', projectId: 'p1', status: TaskStatus.PENDING } as Task];
      mockRepo.findAndCount.mockResolvedValue([tasks, 1]);

      const result = await service.findAll('p1', { status: TaskStatus.PENDING, priority: TaskPriority.HIGH });
      expect(result.data).toHaveLength(1);
      expect(mockRepo.findAndCount).toHaveBeenCalledWith(
        expect.objectContaining({ where: { projectId: 'p1', status: TaskStatus.PENDING, priority: TaskPriority.HIGH } }),
      );
    });
  });

  describe('findOne', () => {
    it('should return task', async () => {
      const task = { id: 't1', title: 'Task', projectId: 'p1' } as Task;
      mockRepo.findOne.mockResolvedValue(task);

      const result = await service.findOne('p1', 't1');
      expect(result.id).toBe('t1');
    });

    it('should throw NotFoundException if task not found', async () => {
      mockRepo.findOne.mockResolvedValue(null);

      await expect(service.findOne('p1', 't1')).rejects.toThrow(NotFoundException);
    });
  });

  describe('update', () => {
    it('should update task status', async () => {
      const task = { id: 't1', title: 'Task', status: TaskStatus.PENDING, projectId: 'p1' } as Task;
      mockRepo.findOne.mockResolvedValue(task);
      mockRepo.save.mockResolvedValue({ ...task, status: TaskStatus.DONE });

      const result = await service.update('p1', 't1', { status: TaskStatus.DONE });
      expect(result.status).toBe(TaskStatus.DONE);
    });
  });

  describe('delete', () => {
    it('should remove the task', async () => {
      const task = { id: 't1', title: 'Task', projectId: 'p1' } as Task;
      mockRepo.findOne.mockResolvedValue(task);
      mockRepo.remove.mockResolvedValue(task);

      await service.delete('p1', 't1');

      expect(mockRepo.remove).toHaveBeenCalledWith(task);
    });
  });
});
