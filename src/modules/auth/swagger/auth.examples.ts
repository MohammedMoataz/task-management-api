export const registerBodyExample = {
  name: 'John Doe',
  email: 'john@example.com',
  password: 'secret123',
};

export const loginBodyExample = {
  email: 'admin@example.com',
  password: 'admin123',
};

export const registerResponseExample = {
  user: {
    id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
    name: 'John Doe',
    email: 'john@example.com',
    role: 'member',
    createdAt: '2026-06-26T00:00:00.000Z',
    updatedAt: '2026-06-26T00:00:00.000Z',
  },
  token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIzZmE4NWY2NC01NzE3LTQ1NjItYjNmYy0yYzk2M2Y2NmFmYTYiLCJlbWFpbCI6ImpvaG5AZXhhbXBsZS5jb20iLCJyb2xlIjoibWVtYmVyIiwiaWF0IjoxNzE5NTAwMDAwLCJleHAiOjE3MTk1ODY0MDB9.signature',
};

export const loginResponseExample = {
  token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIzZmE4NWY2NC01NzE3LTQ1NjItYjNmYy0yYzk2M2Y2NmFmYTYiLCJlbWFpbCI6ImFkbWluQGV4YW1wbGUuY29tIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzE5NTAwMDAwLCJleHAiOjE3MTk1ODY0MDB9.signature',
};
