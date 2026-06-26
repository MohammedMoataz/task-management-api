import { Test } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';
import { ProjectsService } from '../projects.service';
import { Project, ProjectStatus } from '../entities/project.entity';
import { UserRole } from '../../users/entities/user.entity';

const mockRepo = {
  create: jest.fn(),
  save: jest.fn(),
  findOne: jest.fn(),
  findAndCount: jest.fn(),
  remove: jest.fn(),
};

describe('ProjectsService', () => {
  let service: ProjectsService;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        ProjectsService,
        { provide: getRepositoryToken(Project), useValue: mockRepo },
      ],
    }).compile();

    service = module.get<ProjectsService>(ProjectsService);
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('should create a project', async () => {
      const project = { id: '1', title: 'Test', description: 'desc', status: ProjectStatus.ACTIVE, ownerId: 'u1' } as Project;
      mockRepo.create.mockReturnValue(project);
      mockRepo.save.mockResolvedValue(project);

      const result = await service.create('u1', { title: 'Test', description: 'desc' });
      expect(result.title).toBe('Test');
    });
  });

  describe('findAll', () => {
    it('should return paginated projects for member', async () => {
      const projects = [{ id: '1', title: 'P1', ownerId: 'u1' } as Project];
      mockRepo.findAndCount.mockResolvedValue([projects, 1]);

      const result = await service.findAll('u1', UserRole.MEMBER, {});
      expect(result.data).toHaveLength(1);
      expect(mockRepo.findAndCount).toHaveBeenCalledWith(
        expect.objectContaining({ where: { ownerId: 'u1' } }),
      );
    });

    it('should return all projects for admin', async () => {
      mockRepo.findAndCount.mockResolvedValue([[], 0]);

      await service.findAll('u1', UserRole.ADMIN, {});
      expect(mockRepo.findAndCount).toHaveBeenCalledWith(
        expect.objectContaining({ where: {} }),
      );
    });
  });

  describe('findOne', () => {
    it('should return project for owner', async () => {
      const project = { id: '1', title: 'P1', ownerId: 'u1' } as Project;
      mockRepo.findOne.mockResolvedValue(project);

      const result = await service.findOne('u1', UserRole.MEMBER, '1');
      expect(result.id).toBe('1');
    });

    it('should return project for admin', async () => {
      const project = { id: '1', title: 'P1', ownerId: 'u2' } as Project;
      mockRepo.findOne.mockResolvedValue(project);

      const result = await service.findOne('u1', UserRole.ADMIN, '1');
      expect(result.id).toBe('1');
    });

    it('should throw NotFoundException for non-owner', async () => {
      mockRepo.findOne.mockResolvedValue({ id: '1', ownerId: 'u2' } as Project);

      await expect(service.findOne('u1', UserRole.MEMBER, '1')).rejects.toThrow(NotFoundException);
    });
  });

  describe('update', () => {
    it('should update and return the modified project', async () => {
      const project = { id: '1', title: 'Old Title', ownerId: 'u1' } as Project;
      const updated = { ...project, title: 'New Title' };
      mockRepo.findOne.mockResolvedValue(project);
      mockRepo.save.mockResolvedValue(updated);

      const result = await service.update('u1', UserRole.MEMBER, '1', { title: 'New Title' });

      expect(mockRepo.save).toHaveBeenCalled();
      expect(result.title).toBe('New Title');
    });
  });

  describe('delete', () => {
    it('should remove the project', async () => {
      const project = { id: '1', title: 'P1', ownerId: 'u1' } as Project;
      mockRepo.findOne.mockResolvedValue(project);
      mockRepo.remove.mockResolvedValue(project);

      await service.delete('u1', UserRole.MEMBER, '1');

      expect(mockRepo.remove).toHaveBeenCalledWith(project);
    });
  });
});
