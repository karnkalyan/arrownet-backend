import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const tables = ['package', 'setupCharge', 'tariffNote'];
  for (const table of tables) {
    const records = await (prisma as any)[table].findMany();
    const maxId = records.length > 0 ? Math.max(...records.map((r: any) => r.id)) : 0;
    console.log(`${table} - Total: ${records.length}, Max ID: ${maxId}`);
    if (maxId === 2147483647) {
       console.log(`WARNING: ${table} has ID overflow! Fixing...`);
       await (prisma as any)[table].deleteMany({ where: { id: 2147483647 } });
       await prisma.$executeRawUnsafe(`ALTER TABLE ${table.charAt(0).toUpperCase() + table.slice(1)} AUTO_INCREMENT = 1`);
       console.log(`Fixed ${table}`);
    }
  }
  await prisma.$disconnect();
}

main().catch(async (e) => {
  console.error(e);
  await prisma.$disconnect();
});
