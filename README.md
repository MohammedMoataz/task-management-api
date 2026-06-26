# Project Management API

A RESTful API for managing projects and tasks, built with NestJS, TypeORM, PostgreSQL, and JWT authentication.

## Features

- JWT authentication with bcrypt password hashing
- Role-based access control (admin, member)
- Project CRUD with ownership enforcement
- Task CRUD nested under projects
- Pagination, sorting, and filtering on list endpoints
- Zod validation with Swagger docs
- TypeORM migrations and seed data
- Docker Compose setup
- Unit and e2e tests

## Quick Start

### Prerequisites

- Node.js 20+
- PostgreSQL (or Docker)

### Environment

Copy `.env.example` to `.env` and adjust values:

```bash
cp .env.example .env
```

### Docker Compose

```bash
docker-compose up
```

This starts PostgreSQL, runs migrations, seeds data, and starts the API.

### Local Development

```bash
# Install dependencies
npm install

# Run migrations
npm run migration:run

# Seed data
npm run seed

# Start dev server
npm run start:dev
```

The API will be at `http://localhost:4000/api` and Swagger docs at `http://localhost:4000/docs`.

## API Endpoints

### Auth
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login and get JWT

### Projects
- `POST /api/projects` - Create project
- `GET /api/projects` - List projects (paginated, filter by status)
- `GET /api/projects/:id` - Get project
- `PATCH /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Tasks
- `POST /api/projects/:projectId/tasks` - Create task
- `GET /api/projects/:projectId/tasks` - List tasks (paginated, filter by status/priority)
- `GET /api/projects/:projectId/tasks/:id` - Get task
- `PATCH /api/projects/:projectId/tasks/:id` - Update task
- `DELETE /api/projects/:projectId/tasks/:id` - Delete task

## List Query Parameters

- `page` (default 1)
- `limit` (default 10, max 100)
- `sortBy` (`createdAt`, `updatedAt`, `title`)
- `order` (`asc`, `desc`)
- `status` (projects: `active`, `archived`, `completed`; tasks: `pending`, `in_progress`, `done`)
- `priority` (tasks: `low`, `medium`, `high`)

## Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Coverage
npm run test:cov
```

## Database

### Migrations

```bash
# Generate migration from entities
npm run migration:generate -- src/database/migrations/MigrationName

# Run migrations
npm run migration:run

# Revert last migration
npm run migration:revert
```

### Seed

```bash
npm run seed
```

Seed creates:
- Admin user: `admin@example.com` / `admin123`
- Member user: `member@example.com` / `member123`
- 3 sample projects (2 active, 1 archived)
- 8 tasks across all statuses and priorities

## Architecture

```
Module -> Controller -> Service -> Repository (TypeORM Entity)
```

- `Controller` — HTTP layer, validation, response shaping
- `Service` — business logic, ownership checks, orchestration
- `Repository/Entity` — persistence via TypeORM
- `common/` — guards, decorators, filters, validation pipes, pagination helpers
