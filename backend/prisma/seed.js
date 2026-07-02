import pkg from '../src/generated/client/index.js';
const { PrismaClient } = pkg;
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');
  
  // Clear DB
  await prisma.donation.deleteMany();
  await prisma.report.deleteMany();
  await prisma.organization.deleteMany();
  await prisma.alert.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash('password123', 10);

  // Users
  const admin = await prisma.user.create({ data: { email: 'admin@retreevolution.org', passwordHash, name: 'Admin', role: 'ADMIN' } });
  const ranger = await prisma.user.create({ data: { email: 'ranger@retreevolution.org', passwordHash, name: 'Forest Ranger', role: 'RANGER' } });
  
  const donor1 = await prisma.user.create({ data: { email: 'donor1@example.com', passwordHash, name: 'Alice Smith', role: 'DONOR' } });
  const donor2 = await prisma.user.create({ data: { email: 'donor2@example.com', passwordHash, name: 'Bob Jones', role: 'DONOR' } });
  const donor3 = await prisma.user.create({ data: { email: 'donor3@example.com', passwordHash, name: 'Charlie Brown', role: 'DONOR' } });

  const orgUser1 = await prisma.user.create({ data: { email: 'org1@example.com', passwordHash, name: 'Green Earth Foundation', role: 'ORG' } });
  const orgUser2 = await prisma.user.create({ data: { email: 'org2@example.com', passwordHash, name: 'Tree Planters Intl', role: 'ORG' } });

  // Organizations
  const org1 = await prisma.organization.create({
    data: { userId: orgUser1.id, name: orgUser1.name, status: 'APPROVED', lastReportDate: new Date() }
  });
  const org2 = await prisma.organization.create({
    data: { userId: orgUser2.id, name: orgUser2.name, status: 'APPROVED', lastReportDate: new Date() }
  });

  // Donations (Leaderboard)
  await prisma.donation.create({ data: { donorId: donor1.id, amount: 500, status: 'COMPLETED' } });
  await prisma.donation.create({ data: { donorId: donor2.id, amount: 1500, status: 'COMPLETED' } });
  await prisma.donation.create({ data: { donorId: donor3.id, amount: 250, status: 'COMPLETED' } });
  await prisma.donation.create({ data: { donorId: donor1.id, amount: 100, status: 'COMPLETED' } });

  // Alerts
  await prisma.alert.create({ data: { type: 'DEFORESTATION', lat: -3.4653, lng: -62.2159, severity: 3, status: 'UNVERIFIED' } });
  await prisma.alert.create({ data: { type: 'DEFORESTATION', lat: -4.1123, lng: -61.9876, severity: 2, status: 'VERIFIED' } });
  await prisma.alert.create({ data: { type: 'CHAINSAW', lat: -3.8765, lng: -62.4567, severity: 1, status: 'UNVERIFIED' } });
  await prisma.alert.create({ data: { type: 'CHAINSAW', lat: -4.0012, lng: -62.1122, severity: 2, status: 'FALSE_ALARM' } });

  // Afforestation Reports (Mocked via Reports)
  await prisma.report.create({ data: { orgId: org1.id, month: 6, year: 2026, content: 'Planted 500 saplings in sector A. Image: url_before, url_after' } });
  await prisma.report.create({ data: { orgId: org1.id, month: 5, year: 2026, content: 'Planted 200 saplings in sector B.' } });
  await prisma.report.create({ data: { orgId: org2.id, month: 6, year: 2026, content: 'Planted 1000 saplings in sector C.' } });

  console.log('Seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });


