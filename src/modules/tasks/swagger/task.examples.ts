const TASK_ID = 'b2c3d4e5-f6a7-8901-bcde-f12345678901';
const PROJECT_ID = '3fa85f64-5717-4562-b3fc-2c963f66afa6';

export const createTaskBodyExample = {
  title: 'Design mockups',
  description: 'Create wireframes for the homepage',
  status: 'pending',
  priority: 'high',
  dueDate: '2026-07-31T00:00:00.000Z',
};

export const updateTaskBodyExample = {
  status: 'in_progress',
  priority: 'medium',
};

export const taskResponseExample = {
  id: TASK_ID,
  title: 'Design mockups',
  description: 'Create wireframes for the homepage',
  status: 'pending',
  priority: 'high',
  dueDate: '2026-07-31T00:00:00.000Z',
  projectId: PROJECT_ID,
  createdAt: '2026-06-26T00:00:00.000Z',
  updatedAt: '2026-06-26T00:00:00.000Z',
};

export const taskListResponseExample = {
  data: [taskResponseExample],
  meta: {
    page: 1,
    limit: 10,
    total: 1,
    totalPages: 1,
  },
};
