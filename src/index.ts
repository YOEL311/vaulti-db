import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  console.log('🚀 Prisma TypeScript Example');
  
  // Example: Get all users with their posts
  const users = await prisma.user.findMany({
    include: {
      posts: true,
    },
  });

  console.log('\n📊 Users in database:');
  users.forEach((user) => {
    console.log(`\n- ${user.name} (${user.email}) - ${user.role}`);
    console.log(`  Posts: ${user.posts.length}`);
    user.posts.forEach((post) => {
      console.log(`    - ${post.title} ${post.published ? '✅' : '📝'}`);
    });
  });

  // Example: Get all published posts
  const publishedPosts = await prisma.post.findMany({
    where: {
      published: true,
    },
    include: {
      author: true,
    },
  });

  console.log('\n\n📰 Published posts:');
  publishedPosts.forEach((post) => {
    console.log(`- ${post.title} by ${post.author?.name || 'Anonymous'}`);
  });
}

main()
  .catch((e: Error) => {
    console.error('❌ Error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

