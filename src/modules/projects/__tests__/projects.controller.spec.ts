import { Test } from '@nestjs/testing';
import { ProjectsController } from '../projects.controller';
import { ProjectsService } from '../projects.service';
import { UserRole } from '../../users/entities/user.entity';
import { Project } from '../entities/project.entity';

const mockProjectsService = {
  create: jest.fn(),
  findAll: jest.fn(),
  findOne: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
};

const mockUser = { id: 'u1', role: UserRole.MEMBER };

describe('ProjectsController', () => {
  let controller: ProjectsController;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      controllers: [ProjectsController],
      providers: [{ provide: ProjectsService, useValue: mockProjectsService }],
    }).compile();

    controller = module.get<ProjectsController>(ProjectsController);
    jest.clearAllMocks();
  });

  it('create delegates to projectsService.create with user.id and dto', async () => {
    const dto = { title: 'My Project' };
    mockProjectsService.create.mockResolvedValue({ id: '1', ...dto } as Project);

    await controller.create(mockUser, dto as any);

    expect(mockProjectsService.create).toHaveBeenCalledWith('u1', dto);
  });

  it('findAll delegates to projectsService.findAll with user.id, user.role and query', async () => {
    const query = { page: 1, limit: 10 };
    mockProjectsService.findAll.mockResolvedValue({ data: [], meta: {} });

    await controller.findAll(mockUser, query as any);

    expect(mockProjectsService.findAll).toHaveBeenCalledWith('u1', UserRole.MEMBER, query);
  });

  it('findOne delegates to projectsService.findOne with user.id, user.role and id', async () => {
    mockProjectsService.findOne.mockResolvedValue({ id: '1' } as Project);

    await controller.findOne(mockUser, '1');

    expect(mockProjectsService.findOne).toHaveBeenCalledWith('u1', UserRole.MEMBER, '1');
  });

  it('update delegates to projectsService.update with user.id, user.role, id and dto', async () => {
    const dto = { title: 'Updated' };
    mockProjectsService.update.mockResolvedValue({ id: '1', ...dto } as Project);

    await controller.update(mockUser, '1', dto as any);

    expect(mockProjectsService.update).toHaveBeenCalledWith('u1', UserRole.MEMBER, '1', dto);
  });

  it('delete delegates to projectsService.delete with user.id, user.role and id', async () => {
    mockProjectsService.delete.mockResolvedValue(undefined);

    await controller.delete(mockUser, '1');

    expect(mockProjectsService.delete).toHaveBeenCalledWith('u1', UserRole.MEMBER, '1');
  });
});
