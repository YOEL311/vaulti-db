# Vaulti DB - Node.js + Postgres + Prisma (TypeScript)

A simple database setup using Node.js, PostgreSQL, and Prisma ORM with User and Post models, built with TypeScript.

## Database Schema

- **User**: id, email, name, role (USER/ADMIN), createdAt
- **Post**: id, title, published, authorId, createdAt, updatedAt

## Setup Instructions

### 1. Create Environment File

Create a `.env` file in the root directory with the following content:

```
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/vaultidb?schema=public"
```

### 2. Start PostgreSQL with Docker

```bash
docker-compose up -d
```

This will start a PostgreSQL 15 container with:
- Database: vaultidb
- User: postgres
- Password: postgres
- Port: 5432

### 3. Install Dependencies

```bash
npm install
```

### 4. Generate Prisma Client

```bash
npx prisma generate
```

### 5. Run Database Migration

```bash
npx prisma migrate dev --name init
```

This will:
- Create the tables in your PostgreSQL database
- Generate the migration files in `prisma/migrations/`

### 6. Seed the Database with Demo Data

```bash
npm run prisma:seed
```

This will populate your database with demo data:
- 4 users (Alice - Admin, Bob, Charlie, Diana - Users)
- 6 posts (some published, some drafts)
- Various user-post relationships

### 7. Run the Example TypeScript Script (Optional)

```bash
npm run dev
```

This will run the example script that displays all users and their posts from the database.

## Useful Commands

### Database Commands
- **Seed database with demo data**: `npm run prisma:seed`
- **View database in Prisma Studio**: `npm run prisma:studio`
- **Generate Prisma Client**: `npm run prisma:generate`
- **Run migrations**: `npm run prisma:migrate`

### TypeScript Commands
- **Run development script**: `npm run dev`
- **Build TypeScript**: `npm run build`

### Docker Commands
- **Stop Docker container**: `docker-compose down`
- **Stop and remove volumes**: `docker-compose down -v`

## Database Connection

Your PostgreSQL database is accessible at:
- Host: localhost
- Port: 5432
- Database: vaultidb
- User: postgres
- Password: postgres

You can connect to it using any PostgreSQL client or through Prisma.

# vaulti-db
