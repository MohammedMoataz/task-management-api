import { Injectable, CanActivate, ExecutionContext, BadRequestException } from '@nestjs/common';
import { isUUID } from 'class-validator';
import { ProjectsService } from '../../projects/projects.service';

@Injectable()
export class ProjectAccessGuard implements CanActivate {
  constructor(private readonly projectsService: ProjectsService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const { projectId } = request.params;
    const user = request.user;

    if (!isUUID(projectId)) {
      throw new BadRequestException('projectId must be a valid UUID');
    }

    const project = await this.projectsService.findOne(user.id, user.role, projectId);
    request.project = project;
    return true;
  }
}
