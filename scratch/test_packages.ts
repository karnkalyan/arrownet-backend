import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  try {
    const packages = await prisma.package.findMany({
      orderBy: [{ priority: 'desc' }, { createdAt: 'desc' }]
    });
    console.log('Packages fetched:', packages.length);
  } catch (e: any) {
    console.error('ERROR FETCHING PACKAGES:', e.message);
  }
  await prisma.$disconnect();
}

main();
