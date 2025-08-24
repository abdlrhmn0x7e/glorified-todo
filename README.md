## Glorified Todo

A small, production-grade Todo API built with NestJS 11, GraphQL (Apollo), CQRS, and Prisma on PostgreSQL. It demonstrates layered architecture (domain/application/infrastructure), value objects, and event-driven flows.

### Features

- **List todos**: Query all tasks
- **Create todo**: Title, description, and status (DONE | PENDING)

### Tech Stack

- **Backend**: NestJS 11, @nestjs/cqrs
- **API**: GraphQL (Apollo Server) at `/graphql`
- **ORM**: Prisma
- **DB**: PostgreSQL (via Docker Compose)
- **Lang/Tooling**: TypeScript, ESLint, Prettier, Jest

## Getting Started

### Prerequisites

- **Node.js**: 18+ recommended
- **pnpm**: Install globally (`npm i -g pnpm`)
- **Docker** and **Docker Compose**: for PostgreSQL

### 1) Start PostgreSQL

This repo ships a Compose file exposing Postgres on port 5434.

```bash
docker compose up -d
```

Default credentials (from `docker-compose.yml`):

- **user**: `postgres`
- **password**: `mysecretpassword`
- **database**: `postgres`
- **port**: `5434` (host) -> `5432` (container)

### 2) Configure environment

Create `.env` in the project root with your database URL. Example:

```bash
cp .env.example .env # if you create an example file
```

Or create `.env` directly with:

````bash
echo 'DATABASE_URL="postgresql://postgres:mysecretpassword@localhost:5434/postgres?schema=public"' > .env
``;

### 3) Install dependencies

```bash
pnpm install
````

### 4) Prisma setup

```bash
pnpm exec prisma generate
pnpm exec prisma migrate dev --name init
```

This will create and migrate the database based on `prisma/schema.prisma`.

### 5) Run the server

```bash
pnpm run start:dev
```

Open the GraphQL Playground at `http://localhost:3000/graphql`.

## GraphQL API

### Types

- **Task**: `id: ID!`, `title: String!`, `description: String!`, `status: TaskStatus!`
- **TaskStatus**: `DONE | PENDING`

### Queries

```graphql
query Todos {
  todos {
    id
    title
    description
    status
  }
}
```

### Mutations

```graphql
mutation CreateTodo {
  createTodo(
    createTodoInput: {
      title: "Buy milk"
      description: "Remember to buy milk on the way home"
      status: PENDING
    }
  ) {
    id
    title
    description
    status
  }
}
```

## Scripts

```bash
pnpm run start         # Start
pnpm run start:dev     # Start (watch)
pnpm run start:prod    # Start compiled build
pnpm run build         # Compile TypeScript
pnpm run lint          # ESLint (with --fix)
pnpm run test          # Unit tests (Jest)
pnpm run test:e2e      # e2e tests
pnpm run test:cov      # Coverage
```

## Project Structure

```text
src/
  main.ts
  app.module.ts
  core/
  task/
    domain/           # Entities, value objects, domain events, factories
    application/      # Commands, queries, service (CQRS)
    infrastructure/   # Repositories, mappers, persistence (Prisma/In-memory)
    presenters/
      graphql/        # Resolver, DTOs, GraphQL types
```

Prisma schema: `prisma/schema.prisma`

## Docker

- Start DB: `docker compose up -d`
- Stop DB: `docker compose down`

If you change the Prisma schema, run migrations again:

```bash
pnpm exec prisma migrate dev
```
