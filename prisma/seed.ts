import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  // 1. Clean existing package/tariff data
  await prisma.packagePricing.deleteMany();
  await prisma.packageBenefit.deleteMany();
  await prisma.package.deleteMany();
  await prisma.setupCharge.deleteMany();
  await prisma.tariffNote.deleteMany();

  // 2. Ensure Admin User Exists (Upsert instead of Delete/Create)
  const hashedPassword = await bcrypt.hash('Admin@123', 10);
  await prisma.user.upsert({
    where: { email: 'admin@arrownet.com.np' },
    update: {},
    create: {
      email: 'admin@arrownet.com.np',
      passwordHash: hashedPassword,
      role: 'SUPERADMIN',
    },
  });

  // 3. One Time Setup Charges
  await prisma.setupCharge.createMany({
    data: [
      { itemName: 'Drop Wire', price: 'Rs. 1,000', category: 'Internet', note: '*Exclusive 13% VAT', sortOrder: 1 },
      { itemName: 'Single Band ONU Router', price: 'Rs. 2,500', category: 'Internet', note: '*Exclusive 13% VAT', sortOrder: 2 },
      { itemName: 'Dual Band ONU Router', price: 'Rs. 3,500', category: 'Internet', note: '*Exclusive 13% VAT', sortOrder: 3 },
      { itemName: 'Service Charge', price: 'Rs. 500', category: 'Internet', note: '*Exclusive 13% VAT', sortOrder: 4 },
      { itemName: 'STB Activation Charge', price: 'Rs. 3,000', category: 'TV', note: '*Exclusive 13% VAT', sortOrder: 5 },
      { itemName: 'TV Deposit (Refundable)', price: 'Rs. 500', category: 'TV', note: 'No taxes applicable', sortOrder: 6 },
      { itemName: 'Coax Cable', price: 'Rs. 30 / meter', category: 'TV', note: 'As per actual usage', sortOrder: 7 },
    ]
  });

  // 4. Footer Notes
  await prisma.tariffNote.createMany({
    data: [
      { text: 'All the prices are INCLUSIVE of 13% VAT.', sortOrder: 1 },
      { text: 'Fair Usage Policy is applicable on all plans.', sortOrder: 2 },
      { text: 'Security Deposit shall be refunded only after working CPE device and SET-UP Box has been returned.', sortOrder: 3 },
      { text: 'No taxes applicable for security deposit.', sortOrder: 4 },
      { text: 'Speed/Rate/Plan mentioned are subject to change without notice.', sortOrder: 5 },
      { text: 'These rates are not applicable to Cyber Cafes and Corporate Clients.', sortOrder: 6 },
      { text: 'We Arrownet gaurantees latency and speed within its own network using LAN/Ethernet cable only.', sortOrder: 7 },
    ]
  });

  // 5. FTTH NEW Plans
  const ftthPlans = [
    { speed: '111Mbps', basePrices: [1150, 3278, 11500], durations: [1, 3, 12] },
    { speed: '155Mbps', basePrices: [1200, 3420, 12000], durations: [1, 3, 12] },
    { speed: '211Mbps', basePrices: [1300, 3705, 13000], durations: [1, 3, 12] },
    { speed: '255Mbps', basePrices: [1450, 4133, 14504], durations: [1, 3, 12] },
    { speed: '311Mbps', basePrices: [1550, 4418, 15500], durations: [1, 3, 12] },
  ];

  for (const plan of ftthPlans) {
    await prisma.package.create({
      data: {
        name: `Arrownet Home Ultra ${plan.speed}`,
        speed: plan.speed,
        type: 'FTTH',
        description: `Enjoy super-fast & reliable ${plan.speed} broadband Wifi. Perfect for high-definition streaming and gaming.`,
        features: 'Unlimited Data, Free Installation, 24/7 Support, Dual Band Router Support',
        routerInfo: 'Dual Band G6 Router',
        pricingTiers: {
          create: plan.durations.map((d, i) => ({
            duration: d,
            durationUnit: d === 12 ? 'Year' : 'Months',
            basePrice: plan.basePrices[i],
            taxIncPrice: Math.round(plan.basePrices[i] * 1.13),
            isBestValue: d === 12
          }))
        },
        benefits: {
          create: [
            { title: 'Lowest Latency', description: 'Optimized routing for lag-free gaming and video calls.' },
            { title: 'Seamless Performance', description: 'Consistent speeds even during peak hours.' },
            { title: 'Fast Internet', description: 'Blazing fast downloads and buffer-free 4K streaming.' }
          ]
        }
      }
    });
  }

  // 6. SOHO Internet NEW Plans
  const sohoPlans = [
    { speed: '20Mbps', basePrices: [1748, 5243, 10442, 19226], durations: [1, 3, 6, 12] },
    { speed: '77Mbps', basePrices: [2500, 7500, 14250, 27000], durations: [1, 3, 6, 12] },
    { speed: '88Mbps', basePrices: [5000, 15000, 28500, 54000], durations: [1, 3, 6, 12] },
    { speed: '99Mbps', basePrices: [7500, 22500, 42750, 81000], durations: [1, 3, 6, 12] },
  ];

  for (const plan of sohoPlans) {
    await prisma.package.create({
      data: {
        name: `Arrownet Pro SOHO ${plan.speed}`,
        speed: plan.speed,
        type: 'SOHO',
        description: 'Dedicated business-grade connectivity with SLA guarantees for small offices and home workers.',
        features: 'SLA Guarantee, Dedicated IP, Priority Traffic, Managed NOC',
        routerInfo: 'Enterprise Grade Router',
        pricingTiers: {
          create: plan.durations.map((d, i) => ({
            duration: d,
            durationUnit: d === 1 ? 'Month' : 'Months',
            basePrice: plan.basePrices[i],
            taxIncPrice: Math.round(plan.basePrices[i] * 1.13),
            isBestValue: d === 12
          }))
        },
        benefits: {
          create: [
            { title: 'SLA Guarantee', description: '99.9% uptime guaranteed for your business critical operations.' },
            { title: 'Dedicated IP', description: 'Static IP address for hosting, VPNs, and secure access.' },
            { title: 'Priority Traffic', description: 'Your business data gets the fast lane on our network.' }
          ]
        }
      }
    });
  }

  // 7. Careers Data
  await prisma.cMSCareer.deleteMany();
  await prisma.cMSCareer.createMany({
    data: [
      { 
        title: 'Network Infrastructure Engineer', 
        department: 'Engineering', 
        type: 'Full-time', 
        location: 'HQ / Field', 
        status: 'Active',
        description: 'Design, implement, and troubleshoot ultra-high-density network infrastructure including carrier-grade fiber optic, wireless, and enterprise core routing solutions.', 
        requirements: 'JNCIP / CCNP certification preferred\nAdvanced knowledge of BGP, OSPF, and MPLS\nExperience with GPON/EPON hardware\nProficiency in Unix-based network environments' 
      },
      { 
        title: 'Technical Account Manager', 
        department: 'Executive Support', 
        type: 'Full-time', 
        location: 'Kathmandu', 
        status: 'Active',
        description: 'Act as the primary technical contact for our enterprise and corporate clients, ensuring 99.99% service availability and architectural optimization.', 
        requirements: 'Strong technical project management skills\nDeep understanding of enterprise network topologies\nBilingual (Nepali & English) excellence\nPrevious ISP or MSP experience required' 
      },
      { 
        title: 'Frontend Systems Architect', 
        department: 'IT / Operations', 
        type: 'Full-time', 
        location: 'Kathmandu', 
        status: 'Active',
        description: 'Lead the development of mission-critical dashboards, customer procurement portals, and internal diagnostic tools using React and modern animation frameworks.', 
        requirements: 'Expertise in React, TypeScript, and Framer Motion\nDeep understanding of REST/GraphQL architectures\nExperience with large-scale CRM integration\nPortfolio demonstrating premium UI/UX execution' 
      },
      { 
        title: 'Strategic Sales Lead', 
        department: 'Sales', 
        type: 'Full-time', 
        location: 'Kathmandu Valley', 
        status: 'Active',
        description: 'Drive high-ticket enterprise acquisitions and develop strategic partnerships with multi-national corporations and government agencies.', 
        requirements: '5+ years in B2B enterprise sales\nProven record of hitting high-growth targets\nExtensive knowledge of the Nepali tech landscape\nExpert level CRM and pipeline management' 
      }
    ]
  });

  console.log('Database seeded with high-fidelity FTTH, SOHO plans, and Careers data.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
