import 'dotenv/config';
import { DataSource } from 'typeorm';
import { hash } from 'bcryptjs';
import { getBaseDbOptions } from '../../config/database.config';
import { User, UserRole } from '../../modules/users/entities/user.entity';
import { Project, ProjectStatus } from '../../modules/projects/entities/project.entity';
import { Task, TaskStatus, TaskPriority } from '../../modules/tasks/entities/task.entity';

async function seed() {
  const dataSource = new DataSource(getBaseDbOptions());

  await dataSource.initialize();
  const userRepo = dataSource.getRepository(User);
  const projectRepo = dataSource.getRepository(Project);
  const taskRepo = dataSource.getRepository(Task);

  const adminPassword = await hash('admin123', 10);
  const memberPassword = await hash('member123', 10);

  const admin = userRepo.create({
    name: 'Admin User',
    email: 'admin@example.com',
    passwordHash: adminPassword,
    role: UserRole.ADMIN,
  });
  const member = userRepo.create({
    name: 'Member User',
    email: 'member@example.com',
    passwordHash: memberPassword,
    role: UserRole.MEMBER,
  });

  await userRepo.save([admin, member]);

  const project1 = projectRepo.create({
    title: 'Website Redesign',
    description: 'Redesign the company website with modern UI',
    status: ProjectStatus.ACTIVE,
    ownerId: member.id,
  });
  const project2 = projectRepo.create({
    title: 'Mobile App',
    description: 'Build a cross-platform mobile application',
    status: ProjectStatus.ACTIVE,
    ownerId: member.id,
  });
  const project3 = projectRepo.create({
    title: 'Legacy Migration',
    description: 'Migrate old systems to new infrastructure',
    status: ProjectStatus.ARCHIVED,
    ownerId: admin.id,
  });

  await projectRepo.save([project1, project2, project3]);

  const tasks: Task[] = [];
  const taskData = [
    { title: 'Design mockups', status: TaskStatus.DONE, priority: TaskPriority.HIGH, projectId: project1.id },
    { title: 'Implement frontend', status: TaskStatus.IN_PROGRESS, priority: TaskPriority.HIGH, projectId: project1.id },
    { title: 'Write tests', status: TaskStatus.PENDING, priority: TaskPriority.MEDIUM, projectId: project1.id },
    { title: 'Setup repo', status: TaskStatus.DONE, priority: TaskPriority.LOW, projectId: project2.id },
    { title: 'API integration', status: TaskStatus.IN_PROGRESS, priority: TaskPriority.HIGH, projectId: project2.id },
    { title: 'Beta testing', status: TaskStatus.PENDING, priority: TaskPriority.MEDIUM, projectId: project2.id },
    { title: 'Data migration', status: TaskStatus.DONE, priority: TaskPriority.HIGH, projectId: project3.id },
    { title: 'Rollback plan', status: TaskStatus.PENDING, priority: TaskPriority.LOW, projectId: project3.id },
  ];

  for (const t of taskData) {
    tasks.push(taskRepo.create(t));
  }

  await taskRepo.save(tasks);

  console.log('Seed completed successfully');
  await dataSource.destroy();
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
