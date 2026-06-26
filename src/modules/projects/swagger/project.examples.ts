const PROJECT_ID = '3fa85f64-5717-4562-b3fc-2c963f66afa6';
const USER_ID = 'a1b2c3d4-e5f6-7890-abcd-ef1234567890';

export const createProjectBodyExample = {
  title: 'Website Redesign',
  description: 'Redesign the company website with modern UI',
  status: 'active',
};

export const updateProjectBodyExample = {
  title: 'Website Redesign v2',
  status: 'completed',
};

export const projectResponseExample = {
  id: PROJECT_ID,
  title: 'Website Redesign',
  description: 'Redesign the company website with modern UI',
  status: 'active',
  ownerId: USER_ID,
  createdAt: '2026-06-26T00:00:00.000Z',
  updatedAt: '2026-06-26T00:00:00.000Z',
};

export const projectListResponseExample = {
  data: [projectResponseExample],
  meta: {
    page: 1,
    limit: 10,
    total: 1,
    totalPages: 1,
  },
};
