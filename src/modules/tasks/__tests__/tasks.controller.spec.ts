import { Test } from '@nestjs/testing';
import { TasksController } from '../tasks.controller';
import { TasksService } from '../tasks.service';
import { Task, TaskStatus } from '../entities/task.entity';
import { Project, ProjectStatus } from '../../projects/entities/project.entity';
import { ProjectAccessGuard } from '../guards/project-access.guard';

const mockTasksService = {
  create: jest.fn(),
  findAll: jest.fn(),
  findOne: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
};

const mockProject = {
  id: 'p1',
  title: 'Test Project',
  description: null,
  status: ProjectStatus.ACTIVE,
  ownerId: 'u1',
} as Project;

describe('TasksController', () => {
  let controller: TasksController;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      controllers: [TasksController],
      providers: [{ provide: TasksService, useValue: mockTasksService }],
    })
      .overrideGuard(ProjectAccessGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<TasksController>(TasksController);
    jest.clearAllMocks();
  });

  it('create delegates to tasksService.create with project and dto', async () => {
    const dto = { title: 'My Task' };
    mockTasksService.create.mockResolvedValue({ id: 't1', ...dto } as Task);

    await controller.create(mockProject, dto as any);

    expect(mockTasksService.create).toHaveBeenCalledWith(mockProject, dto);
  });

  it('findAll delegates to tasksService.findAll with project.id and query', async () => {
    const query = { page: 1, limit: 10 };
    mockTasksService.findAll.mockResolvedValue({ data: [], meta: {} });

    await controller.findAll(mockProject, query as any);

    expect(mockTasksService.findAll).toHaveBeenCalledWith('p1', query);
  });

  it('findOne delegates to tasksService.findOne with project.id and id', async () => {
    mockTasksService.findOne.mockResolvedValue({ id: 't1' } as Task);

    await controller.findOne(mockProject, 't1');

    expect(mockTasksService.findOne).toHaveBeenCalledWith('p1', 't1');
  });

  it('update delegates to tasksService.update with project.id, id and dto', async () => {
    const dto = { status: TaskStatus.DONE };
    mockTasksService.update.mockResolvedValue({ id: 't1', ...dto } as Task);

    await controller.update(mockProject, 't1', dto as any);

    expect(mockTasksService.update).toHaveBeenCalledWith('p1', 't1', dto);
  });

  it('delete delegates to tasksService.delete with project.id and id', async () => {
    mockTasksService.delete.mockResolvedValue(undefined);

    await controller.delete(mockProject, 't1');

    expect(mockTasksService.delete).toHaveBeenCalledWith('p1', 't1');
  });
});
