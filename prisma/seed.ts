import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  // 1. Clean existing data
  await prisma.packagePricing.deleteMany();
  await prisma.packageBenefit.deleteMany();
  await prisma.package.deleteMany();
  await prisma.setupCharge.deleteMany();
  await prisma.tariffNote.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.branch.deleteMany();
  await prisma.cMSAnnouncement.deleteMany();
  await prisma.fAQ.deleteMany();

  // 2. Ensure Admin User Exists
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

  // 5. FTTH Plans
  const ftthPlans = [
    { speed: '111Mbps', basePrices: [1150, 3278, 11500], durations: [1, 3, 12], priority: 10 },
    { speed: '155Mbps', basePrices: [1200, 3420, 12000], durations: [1, 3, 12], priority: 20 },
    { speed: '211Mbps', basePrices: [1300, 3705, 13000], durations: [1, 3, 12], priority: 30 },
    { speed: '255Mbps', basePrices: [1450, 4133, 14504], durations: [1, 3, 12], priority: 40 },
    { speed: '311Mbps', basePrices: [1550, 4418, 15500], durations: [1, 3, 12], priority: 100 }, // High priority
  ];

  for (const plan of ftthPlans) {
    await prisma.package.create({
      data: {
        name: `Arrownet Home Ultra ${plan.speed}`,
        speed: plan.speed,
        type: 'FTTH',
        priority: plan.priority,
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

  // 6. SOHO Internet Plans
  const sohoPlans = [
    { speed: '20Mbps', basePrices: [1748, 5243, 10442, 19226], durations: [1, 3, 6, 12], priority: 100 },
    { speed: '77Mbps', basePrices: [2500, 7500, 14250, 27000], durations: [1, 3, 6, 12], priority: 35 },
    { speed: '88Mbps', basePrices: [5000, 15000, 28500, 54000], durations: [1, 3, 6, 12], priority: 25 },
    { speed: '99Mbps', basePrices: [7500, 22500, 42750, 81000], durations: [1, 3, 6, 12], priority: 15 },
  ];

  for (const plan of sohoPlans) {
    await prisma.package.create({
      data: {
        name: `Arrownet Pro SOHO ${plan.speed}`,
        speed: plan.speed,
        type: 'SOHO',
        priority: plan.priority,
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
            { title: '99.99% Uptime SLA', description: 'Enterprise-grade uptime guaranteed with proactive monitoring.' },
            { title: '< 2hrs Response', description: 'Guaranteed technical response and on-site support within 2 hours.' },
            { title: 'Priority Traffic', description: 'Your business data gets the fast lane on our network.' }
          ]
        }
      }
    });
  }

  // 7. Testimonials
  await prisma.testimonial.createMany({
    data: [
      { name: 'Rajesh Hamal', designation: 'CEO', company: 'Hamal Productions', type: 'corporate', quote: 'Arrownet provides the most stable fiber connection we have ever used in our production studio.', rating: 5 },
      { name: 'Sita Ram Kattel', designation: 'Chairman', company: 'Dhurmus Suntali Foundation', type: 'corporate', quote: 'Their commitment to quality and service is unmatched in Nepal.', rating: 5 },
      { name: 'Anil Keshary Shah', designation: 'Banking Expert', company: 'Nabil Bank', type: 'corporate', quote: 'Reliable connectivity is the backbone of digital banking. Arrownet delivers exactly that.', rating: 5 },
    ]
  });

  // 8. Blog Posts
  await prisma.blogPost.createMany({
    data: [
      { 
        title: 'Future of Fiber Technology in Nepal', 
        slug: 'future-of-fiber-technology', 
        excerpt: 'Exploring how GPON 2.0 is changing the landscape of internet connectivity.', 
        content: 'Long form content about fiber technology...', 
        author: 'Admin', 
        category: 'Technology', 
        date: '2024-05-01', 
        readTime: '5 min read',
        featured: true
      },
      { 
        title: 'Safe Internet for your Kids', 
        slug: 'safe-internet-for-kids', 
        excerpt: 'Practical tips to ensure your children are safe while browsing the web.', 
        content: 'Long form content about online safety...', 
        author: 'Support Team', 
        category: 'Safety', 
        date: '2024-04-15', 
        readTime: '3 min read' 
      },
    ]
  });

  // 9. Branches
  await prisma.branch.createMany({
    data: [
      { name: 'Head Office', address: 'Baneshwor, Kathmandu', phone: '01-5971333', email: 'info@arrownet.com.np', lat: 27.694646, lon: 85.33106, zone: 'Bagmati' },
      { name: 'Patan Branch', address: 'Kumaripati, Lalitpur', phone: '01-5534123', email: 'patan@arrownet.com.np', lat: 27.668, lon: 85.32, zone: 'Bagmati' },
      { name: 'Bhaktapur Branch', address: 'Suryabinayak, Bhaktapur', phone: '01-6612345', email: 'bhaktapur@arrownet.com.np', lat: 27.66, lon: 85.42, zone: 'Bagmati' },
    ]
  });

  // 10. Announcements
  await prisma.cMSAnnouncement.createMany({
    data: [
      { text: '🎉 New SOHO Plans with 99.99% Uptime SLA are now live!' },
      { text: '🚀 Upgrade to 311Mbps Home Ultra for better streaming experience.' },
      { text: '🛠️ Scheduled maintenance on May 10th from 2AM to 4AM.' },
    ]
  });

  // 11. FAQs
  await prisma.fAQ.createMany({
    data: [
      { question: 'How can I pay my bill online?', answer: 'You can pay using eSewa, Khalti, or Fonepay directly through our mobile app or website.', category: 'Billing' },
      { question: 'What is Fair Usage Policy (FUP)?', answer: 'FUP is a standard practice to ensure fair bandwidth distribution among all users.', category: 'Technical' },
      { question: 'Does Arrownet provide static IP?', answer: 'Yes, we provide static IP addresses for SOHO and Corporate plans.', category: 'Services' },
    ]
  });

  // 12. Careers (Existing)
  await prisma.cMSCareer.createMany({
    data: [
      { 
        title: 'Network Infrastructure Engineer', 
        department: 'Engineering', 
        type: 'Full-time', 
        location: 'HQ / Field', 
        status: 'Active',
        description: 'Design, implement, and troubleshoot ultra-high-density network infrastructure.', 
        requirements: 'CCNP certification, BGP knowledge' 
      },
    ]
  });

  console.log('Database seeded with Testimonials, Blogs, Branches, Announcements, FAQs, and Prioritized Plans.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
