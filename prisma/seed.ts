import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  console.log('🌱 Starting database seeding...');

  // Create users
  const user1 = await prisma.user.create({
    data: {
      email: 'alice@example.com',
      name: 'Alice Johnson',
      role: 'ADMIN',
      posts: {
        create: [
          {
            title: 'Getting Started with Prisma',
            published: true,
          },
          {
            title: 'Advanced Prisma Techniques',
            published: false,
          },
        ],
      },
    },
  });

  const user2 = await prisma.user.create({
    data: {
      email: 'bob@example.com',
      name: 'Bob Smith',
      role: 'USER',
      posts: {
        create: [
          {
            title: 'My First Blog Post',
            published: true,
          },
          {
            title: 'Learning Node.js',
            published: true,
          },
          {
            title: 'Draft: Future Plans',
            published: false,
          },
        ],
      },
    },
  });

  const user3 = await prisma.user.create({
    data: {
      email: 'charlie@example.com',
      name: 'Charlie Davis',
      role: 'USER',
    },
  });

  const user4 = await prisma.user.create({
    data: {
      email: 'diana@example.com',
      name: 'Diana Prince',
      role: 'USER',
      posts: {
        create: [
          {
            title: 'JavaScript Best Practices',
            published: true,
          },
        ],
      },
    },
  });

  // Create a post without an author
  const orphanPost = await prisma.post.create({
    data: {
      title: 'Anonymous Post',
      published: false,
    },
  });

  console.log('✅ Database seeded successfully!');
  console.log(`Created users: ${user1.name}, ${user2.name}, ${user3.name}, ${user4.name}`);
  console.log('Created 6 posts with various authors');
}

main()
  .catch((e: Error) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

