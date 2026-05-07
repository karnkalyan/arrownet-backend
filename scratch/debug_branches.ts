import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const branches = await prisma.branch.findMany();
  console.log('Total branches:', branches.length);
  const maxId = branches.length > 0 ? Math.max(...branches.map(b => b.id)) : 0;
  console.log('Max ID:', maxId);
  console.log('Sample branches:', branches.slice(0, 5));
  await prisma.$disconnect();
}

main().catch(async (e) => {
  console.error(e);
  await prisma.$disconnect();
});
