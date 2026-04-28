import { PrismaClient } from '@prisma/client';
import { hashPassword } from '../src/utils/hash';

const prisma = new PrismaClient();

const mockPackages = [
  // FTTH Packages
  { name: "Upto 111Mbps - FTTH", speed: "111Mbps", price: "1150", type: "FTTH", popular: false, uploadSpeed: "111Mbps", data: "Unlimited", tv: false, description: "Great for HD streaming and seamless browsing.", features: ["Unlimited Data", "Symmetric Upload Available", "Free Installation", "Single Band ONU Router (Rs. 2500)"] },
  { name: "Upto 155Mbps - FTTH", speed: "155Mbps", price: "1200", type: "FTTH", popular: true, uploadSpeed: "155Mbps", data: "Unlimited", tv: false, description: "Most popular for families with multiple devices.", features: ["Unlimited Data", "Symmetric Upload Available", "Free Installation", "Dual Band ONU Router (Rs. 3500)"] },
  { name: "Upto 211Mbps - FTTH", speed: "211Mbps", price: "1300", type: "FTTH", popular: false, uploadSpeed: "211Mbps", data: "Unlimited", tv: false, description: "Perfect for 4K streaming and remote work.", features: ["Unlimited Data", "Symmetric Upload Available", "Free Installation", "Dual Band ONU Router (Rs. 3500)"] },
  { name: "Upto 255Mbps - FTTH", speed: "255Mbps", price: "1450", type: "FTTH", popular: false, uploadSpeed: "255Mbps", data: "Unlimited", tv: false, description: "Ultimate connectivity for gamers and power users.", features: ["Unlimited Data", "Symmetric Upload Available", "Free Installation", "Dual Band ONU Router (Rs. 3500)"] },
  { name: "Upto 311Mbps - FTTH", speed: "311Mbps", price: "1550", type: "FTTH", popular: false, uploadSpeed: "311Mbps", data: "Unlimited", tv: false, description: "Maximum velocity for the entire smart home.", features: ["Unlimited Data", "Symmetric Upload Available", "Free Installation", "Dual Band ONU Router (Rs. 3500)"] },

  // SOHO Packages
  { name: "Upto 20Mbps - SOHO", speed: "20Mbps", price: "1748", type: "SOHO", popular: false, uploadSpeed: "20Mbps", data: "Unlimited", tv: false, description: "Reliable connection for small offices.", features: ["Unlimited Data", "Static IP Available", "Priority Support", "Managed NOC"] },
  { name: "Upto 77Mbps - SOHO", speed: "77Mbps", price: "2500", type: "SOHO", popular: true, uploadSpeed: "77Mbps", data: "Unlimited", tv: false, description: "High-speed access for growing teams.", features: ["Unlimited Data", "Static IP Available", "Priority Support", "Managed NOC"] },
  { name: "Upto 88Mbps - SOHO", speed: "88Mbps", price: "5000", type: "SOHO", popular: false, uploadSpeed: "88Mbps", data: "Unlimited", tv: false, description: "Premium performance for heavy enterprise usage.", features: ["Unlimited Data", "Static IP Included", "Priority Support", "Managed NOC"] },
  { name: "Upto 99Mbps - SOHO", speed: "99Mbps", price: "7500", type: "SOHO", popular: false, uploadSpeed: "99Mbps", data: "Unlimited", tv: false, description: "Elite connectivity with dedicated SLAs.", features: ["Unlimited Data", "Static IP Included", "24/7 Dedicated NOC", "99.9% Uptime SLA"] },
  
  // Corporate Packages
  { name: "Dedicated 1Gbps", speed: "1Gbps", price: "45000", type: "Corporate", popular: false, uploadSpeed: "1Gbps", data: "Unlimited", tv: false, description: "Enterprise grade leased line.", features: ["Unlimited Data", "Static IP Included", "Dedicated NOC", "99.99% Uptime SLA", "BGP Routing"] },
];

const defaultBlogPosts = [
  { title: 'Why Fiber Internet is the Future of Nepal', slug: 'fiber-internet-future-nepal', excerpt: 'Discover how fiber optic technology is transforming internet connectivity...', content: 'Fiber optic internet is changing the way we connect...', author: 'Arrownet Team', category: 'Technology', date: '2026-04-15', readTime: '5 min', featured: true },
  { title: 'Understanding GPON Technology', slug: 'understanding-gpon-technology', excerpt: 'A deep dive into Gigabit Passive Optical Network technology...', content: 'GPON (Gigabit Passive Optical Network) represents a significant leap...', author: 'Engineering Team', category: 'Technology', date: '2026-04-10', readTime: '4 min', featured: false },
  { title: 'Top 5 Routers for 2026', slug: 'top-5-routers-2026', excerpt: 'Check out the best routers to maximize your FTTH speed...', content: 'When upgrading to fiber, having a good router is crucial...', author: 'Support Team', category: 'Tips', date: '2026-04-05', readTime: '3 min', featured: false },
  { title: 'Arrownet Expands Coverage to Pokhara', slug: 'arrownet-expands-coverage-pokhara', excerpt: 'We are thrilled to announce our new fiber network in Pokhara...', content: 'Arrownet is expanding its high-speed fiber network...', author: 'PR Team', category: 'Company News', date: '2026-03-20', readTime: '2 min', featured: true },
  { title: 'Cybersecurity Best Practices for Remote Work', slug: 'cybersecurity-best-practices-remote-work', excerpt: 'Keep your data safe while working from home...', content: 'With the rise of remote work, securing your home network...', author: 'Security Team', category: 'Industry', date: '2026-03-10', readTime: '6 min', featured: false },
];

const defaultFAQs = [
  { question: 'What internet speeds does Arrownet offer?', answer: 'Arrownet offers a range of fiber internet plans starting from 111 Mbps up to 311 Mbps for FTTH, and dedicated lines up to 1 Gbps.', category: 'Plans' },
  { question: 'How long does installation take?', answer: 'For areas already covered by our fiber network, installation typically takes 24-48 hours.', category: 'Installation' },
  { question: 'Is the router free?', answer: 'No, we charge a one-time fee for the ONU Router (Rs. 2500 for Single Band, Rs. 3500 for Dual Band).', category: 'Equipment' },
  { question: 'Do you offer TV services?', answer: 'Yes, IPTV services are available. Activation charge is Rs. 3000 with a refundable deposit of Rs. 500.', category: 'Service' },
  { question: 'Is there a Fair Usage Policy (FUP)?', answer: 'Yes, Fair Usage Policy is applicable on all FTTH and SOHO plans to ensure fair bandwidth distribution.', category: 'Plans' },
  { question: 'What is the refund policy for the security deposit?', answer: 'The security deposit shall be refunded only after the working CPE device and SET-UP Box have been returned.', category: 'Billing' },
  { question: 'Are these rates applicable to Cyber Cafes?', answer: 'No, these rates are not applicable to Cyber Cafes and Corporate Clients. We have specific enterprise plans for them.', category: 'Plans' },
  { question: 'How can I pay my bill?', answer: 'You can pay via eSewa, Khalti, ConnectIPS, or directly at any Arrownet branch.', category: 'Billing' },
];

const defaultBranches = [
  { name: 'Arrownet Head Office', address: '3rd Floor, Malla Complex', phone: '+977 1 5971333', email: 'info@arrownet.com.np', lat: 27.6946, lon: 85.3106, zone: 'Kathmandu' },
  { name: 'Arrownet Lalitpur Branch', address: 'Kupondole, Lalitpur', phone: '+977 1 5523456', email: 'lalitpur@arrownet.com.np', lat: 27.6824, lon: 85.3170, zone: 'Lalitpur' },
  { name: 'Arrownet Bhaktapur Branch', address: 'Suryabinayak, Bhaktapur', phone: '+977 1 6612345', email: 'bhaktapur@arrownet.com.np', lat: 27.6722, lon: 85.4283, zone: 'Bhaktapur' },
  { name: 'Arrownet Pokhara Branch', address: 'Lakeside, Pokhara', phone: '+977 61 465789', email: 'pokhara@arrownet.com.np', lat: 28.2096, lon: 83.9569, zone: 'Pokhara' },
];

const defaultTestimonials = [
  { name: 'Rajesh Hamal', designation: 'IT Director', company: 'Nepal Tech Corp', type: 'corporate', quote: 'Arrownet has been our connectivity partner for over 5 years. Their SOHO plans are incredibly reliable.', rating: 5 },
  { name: 'Suman Pandey', designation: 'CTO', company: 'Digital Nepal Initiative', type: 'government', quote: 'When we needed a reliable ISP for our government digitization project, Arrownet delivered beyond expectations.', rating: 5 },
  { name: 'Aayush Shrestha', designation: 'CEO', company: 'Creative Agency', type: 'corporate', quote: 'The 155Mbps FTTH plan changed how our remote team operates. Seamless video calls and fast uploads.', rating: 4 },
  { name: 'Nita Thapa', designation: 'Director', company: 'Ministry of IT', type: 'government', quote: 'Exceptional service and quick response times from the support team. Highly recommended for critical infrastructure.', rating: 5 },
  { name: 'Bikash Gurung', designation: 'Founder', company: 'Startup Hub', type: 'corporate', quote: 'We use the Corporate Enterprise leased line. Zero downtime in the last 12 months.', rating: 5 },
];

const defaultAnnouncements = [
  { text: "⚡ Upgrade Alert: All FTTH users will receive a free 20Mbps bump starting next month!", active: true },
  { text: "🎉 New Coverage: Arrownet fiber is now available in Pokhara Lakeside.", active: true },
  { text: "⚠️ Scheduled Maintenance: Kathmandu Core Router upgrade on Sunday 2AM-4AM.", active: false },
  { text: "📺 Special Offer: Free IPTV Activation on Annual FTTH subscriptions.", active: true },
];

const defaultServices = [
  { name: 'FTTH', title: 'Fiber To The Home', description: 'Ultra-fast, reliable internet for your entire family.', icon: 'Radio', color: '#E30613' },
  { name: 'SOHO', title: 'Small Office / Home Office', description: 'Business-grade connectivity with SLA guarantees.', icon: 'Zap', color: '#3b82f6' },
  { name: 'Corporate', title: 'Enterprise Solutions', description: 'Dedicated leased lines for mission-critical operations.', icon: 'Layers', color: '#8b5cf6' },
  { name: 'IPTV', title: 'Digital HD TV', description: 'Over 200+ HD channels with catch-up functionality.', icon: 'Tv', color: '#10b981' },
];

const defaultCareers = [
  { title: 'Senior Network Engineer', department: 'Infrastructure', type: 'Full-time', location: 'Kathmandu', status: 'Open', description: 'Looking for an experienced engineer to manage our core BGP routing and GPON networks.' },
  { title: 'Customer Support Executive', department: 'Support', type: 'Full-time', location: 'Lalitpur', status: 'Open', description: 'Join our 24/7 NOC team to assist customers with technical issues.' },
  { title: 'Frontend Developer', department: 'IT', type: 'Full-time', location: 'Remote', status: 'Open', description: 'Help us build the next generation ISP management dashboard using React and Tailwind.' },
  { title: 'Sales Manager', department: 'Sales & Marketing', type: 'Full-time', location: 'Pokhara', status: 'Closed', description: 'Lead our expansion efforts in the western region.' },
];

async function main() {
  console.log('Seeding database with comprehensive mock data...');

  // 1. Clear existing data (optional but good for clean seed)
  await prisma.ticketMessage.deleteMany();
  await prisma.ticket.deleteMany();
  await prisma.invoice.deleteMany();
  await prisma.usage.deleteMany();
  await prisma.customerProfile.deleteMany();
  await prisma.user.deleteMany();
  await prisma.package.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.fAQ.deleteMany();
  await prisma.branch.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.cMSAnnouncement.deleteMany();
  await prisma.cMSService.deleteMany();
  await prisma.cMSCareer.deleteMany();

  // 2. Seed Packages
  for (const pkg of mockPackages) {
    await prisma.package.create({
      data: {
        name: pkg.name,
        speed: pkg.speed,
        price: pkg.price,
        type: pkg.type,
        popular: pkg.popular,
        uploadSpeed: pkg.uploadSpeed,
        data: pkg.data,
        tv: pkg.tv,
        description: pkg.description,
        features: pkg.features,
      }
    });
  }
  const allPackages = await prisma.package.findMany();
  const ftthPackage = allPackages.find(p => p.type === 'FTTH');
  const sohoPackage = allPackages.find(p => p.type === 'SOHO');

  // 3. Seed Users (Admins)
  const defaultPass = await hashPassword('Admin@123');
  
  await prisma.user.create({
    data: { email: 'admin@arrownet.com.np', passwordHash: defaultPass, role: 'SUPERADMIN' }
  });
  await prisma.user.create({
    data: { email: 'editor@arrownet.com.np', passwordHash: defaultPass, role: 'EDITOR_CRM' }
  });
  await prisma.user.create({
    data: { email: 'manager@arrownet.com.np', passwordHash: defaultPass, role: 'ADMIN' }
  });

  // 4. Seed Customers
  const customers = [
    { email: 'ram@arrownet.com.np', name: 'Ram Sharma', phone: '9841000001', address: 'Kathmandu', plan: ftthPackage?.id },
    { email: 'sita@arrownet.com.np', name: 'Sita Thapa', phone: '9841000002', address: 'Lalitpur', plan: ftthPackage?.id },
    { email: 'hari@arrownet.com.np', name: 'Hari Bahadur', phone: '9841000003', address: 'Bhaktapur', plan: sohoPackage?.id },
    { email: 'nepaltech@arrownet.com.np', name: 'Nepal Tech Solutions', phone: '9841000004', address: 'Kathmandu', plan: sohoPackage?.id },
    { email: 'govit@arrownet.com.np', name: 'Gov IT Dept', phone: '9841000005', address: 'Singha Durbar', plan: sohoPackage?.id },
  ];

  for (const cust of customers) {
    const user = await prisma.user.create({
      data: { email: cust.email, passwordHash: defaultPass, role: 'CUSTOMER' }
    });
    
    const profile = await prisma.customerProfile.create({
      data: {
        userId: user.id,
        name: cust.name,
        phone: cust.phone,
        address: cust.address,
        status: Math.random() > 0.2 ? 'Online' : 'Offline',
        planId: cust.plan,
        expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // +30 days
      }
    });

    // Seed Usage
    for (let i = 0; i < 6; i++) {
      const d = Math.floor(Math.random() * 500) + 100;
      const u = Math.floor(Math.random() * 100) + 20;
      await prisma.usage.create({
        data: {
          customerId: profile.id,
          downloadedGB: d,
          uploadedGB: u,
          totalGB: d + u,
          period: `Month ${i+1}`,
          type: 'MONTHLY'
        }
      });
    }

    // Seed Invoice
    await prisma.invoice.create({
      data: {
        customerId: profile.id,
        date: new Date(),
        amount: '1500',
        status: 'Paid',
        planName: 'FTTH Plan',
        period: '1 Month'
      }
    });

    // Seed Tickets
    if (Math.random() > 0.5) {
      const ticket = await prisma.ticket.create({
        data: {
          customerId: profile.id,
          subject: 'Slow connection speed during evening',
          status: 'Open',
          priority: 'High'
        }
      });
      await prisma.ticketMessage.create({
        data: {
          ticketId: ticket.id,
          sender: 'Customer',
          text: 'I am experiencing very slow speeds after 7 PM.',
          time: new Date().toLocaleString()
        }
      });
    }
  }

  // 5. Seed CMS Data
  for (const blog of defaultBlogPosts) await prisma.blogPost.create({ data: blog });
  for (const faq of defaultFAQs) await prisma.fAQ.create({ data: faq });
  for (const branch of defaultBranches) await prisma.branch.create({ data: branch });
  for (const test of defaultTestimonials) await prisma.testimonial.create({ data: test });
  for (const ann of defaultAnnouncements) await prisma.cMSAnnouncement.create({ data: ann });
  for (const srv of defaultServices) await prisma.cMSService.create({ data: srv });
  for (const car of defaultCareers) await prisma.cMSCareer.create({ data: car });

  console.log('Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
