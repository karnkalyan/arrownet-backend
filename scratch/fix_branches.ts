import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const result = await prisma.branch.deleteMany({
    where: { id: 2147483647 }
  });
  console.log('Deleted branches:', result.count);
  
  // Reset auto-increment (MySQL syntax)
  // We need to use $executeRaw for this
  await prisma.$executeRawUnsafe('ALTER TABLE Branch AUTO_INCREMENT = 1');
  console.log('Auto-increment reset to 1');
  
  await prisma.$disconnect();
}

main().catch(async (e) => {
  console.error(e);
  await prisma.$disconnect();
});
