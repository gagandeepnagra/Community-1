import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Clear existing data
  await prisma.activity.deleteMany();
  await prisma.award.deleteMany();
  await prisma.like.deleteMany();
  await prisma.reply.deleteMany();
  await prisma.post.deleteMany();
  await prisma.session.deleteMany();
  await prisma.connection.deleteMany();
  await prisma.venture.deleteMany();
  await prisma.popularCategory.deleteMany();
  await prisma.user.deleteMany();

  const hashedPassword = await bcrypt.hash('wfglobal', 10);

  // Create users
  const gagandeep = await prisma.user.create({
    data: {
      username: 'gagandeep',
      password: hashedPassword,
      mobile: '9876543210',
      email: 'gagandeep@chikankariexports.in',
      name: 'Gagandeep Singh',
      initials: 'GS',
      title: 'Founder & Managing Director',
      bio: 'Third-generation Lucknowi with deep roots in Chikankari craftsmanship. After 6 years in textile sourcing for international brands, returned to Lucknow to modernize family artisan network and build direct export relationships. Now working with 200+ artisans across UP, exporting premium Chikankari to EU and North America.',
      linkedin: 'linkedin.com/in/gagandeepsingh-chikankari',
      phone: '+91 98765 43210',
    },
  });

  const rajesh = await prisma.user.create({
    data: {
      username: 'rajesh',
      password: hashedPassword,
      mobile: '9876543211',
      email: 'rajesh@fleetzen.in',
      name: 'Rajesh Kumar',
      initials: 'RK',
      title: 'CEO & Founder',
      bio: 'Building FleetZen to transform mid-market logistics in India.',
    },
  });

  const anita = await prisma.user.create({
    data: {
      username: 'anita',
      password: hashedPassword,
      mobile: '9876543212',
      email: 'anita@healthsync.in',
      name: 'Dr. Anita Desai',
      initials: 'AD',
      title: 'CEO & Founder',
      bio: 'Doctor-turned-entrepreneur building digital health infrastructure for Bharat.',
    },
  });

  const amit = await prisma.user.create({
    data: {
      username: 'amit',
      password: hashedPassword,
      mobile: '9876543213',
      email: 'amit@farmconnect.in',
      name: 'Amit Singh',
      initials: 'AS',
      title: 'CEO & Founder',
      bio: 'Passionate about solving the farm-to-fork supply chain problem.',
    },
  });

  const sunita = await prisma.user.create({
    data: {
      username: 'sunita',
      password: hashedPassword,
      mobile: '9876543214',
      email: 'sunita@edutrack.in',
      name: 'Sunita Reddy',
      initials: 'SR',
      title: 'CEO & Founder',
      bio: 'EdTech entrepreneur focused on data-driven student outcomes.',
    },
  });

  const sanjay = await prisma.user.create({
    data: {
      username: 'sanjay',
      password: hashedPassword,
      mobile: '9876543215',
      email: 'sanjay@retailos.in',
      name: 'Sanjay Mehta',
      initials: 'SM',
      title: 'CEO & Founder',
      bio: 'Retail tech entrepreneur helping small chains digitize operations.',
    },
  });

  const priya = await prisma.user.create({
    data: {
      username: 'priya',
      password: hashedPassword,
      mobile: '9876543216',
      email: 'priya@techventures.in',
      name: 'Priya Sharma',
      initials: 'PS',
      title: 'CEO & Co-Founder',
      bio: 'Serial entrepreneur with experience in enterprise SaaS.',
    },
  });

  const vikram = await prisma.user.create({
    data: {
      username: 'vikram',
      password: hashedPassword,
      mobile: '9876543217',
      email: 'vikram@salesboost.in',
      name: 'Vikram Patel',
      initials: 'VP',
      title: 'CEO & Founder',
      bio: 'Sales tech entrepreneur building tools for Indian SMBs.',
    },
  });

  const karthik = await prisma.user.create({
    data: {
      username: 'karthik',
      password: hashedPassword,
      mobile: '9876543218',
      email: 'karthik@growthlabs.in',
      name: 'Karthik Menon',
      initials: 'KM',
      title: 'CTO & Co-Founder',
      bio: 'Product builder focused on education technology.',
    },
  });

  const neha = await prisma.user.create({
    data: {
      username: 'neha',
      password: hashedPassword,
      mobile: '9876543219',
      email: 'neha@talentfirst.in',
      name: 'Neha Gupta',
      initials: 'NG',
      title: 'Co-Founder & COO',
      bio: 'Operations specialist helping startups scale their teams.',
    },
  });

  // Create ventures
  await prisma.venture.create({
    data: {
      userId: gagandeep.id,
      name: 'Chikankari Exports India',
      tagline: 'Traditional Lucknowi Chikankari embroidery exports to premium international fashion brands',
      stage: 'Revenue / Traction',
      founded: 2021,
      hq: 'Lucknow',
      regions: 'Uttar Pradesh (manufacturing hubs: Lucknow, Barabanki, Malihabad)',
      category: 'Manufacturing / Exports',
      tags: JSON.stringify(['Textiles', 'Handicrafts', 'Exports', 'B2B', 'ManufacturingExcellence']),
      arr: '₹8.5 Cr',
      customers: 47,
      retention: '87%',
      teamSize: 85,
      seeking: JSON.stringify([
        'Direct buyer connections in EU/US premium fashion retail chains',
        'Export financing and working capital for large orders (₹2-5 Cr)',
        'International trade compliance consultants (GST, customs, DPIIT certification)',
      ]),
      offering: JSON.stringify([
        'Artisan network building and skill development in tier-2/3 cities',
        'Quality control processes for handloom/handicraft exports',
        'Government export incentive scheme navigation (MEIS, RoSCTL, RoDTEP)',
      ]),
      founder: 'Gagandeep Singh',
      cofounder: 'Meera Verma',
      problemSolved: 'International fashion brands struggle to find reliable, quality-assured traditional Indian embroidery manufacturers. Artisans lack direct market access and work through multiple middlemen, reducing their earnings by 40-60%.',
      solution: 'Digital quality tracking + artisan training programs + direct brand relationships. We provide end-to-end manufacturing (design consultation → production → QC → logistics) with full traceability and ethical production certification.',
      fundingStatus: 'Bootstrapped + Export Credit',
      revenueGrowth: '+67% YoY',
      primaryBuyer: 'Fashion Buyers / Sourcing Heads at Premium Brands',
      keyMetrics: JSON.stringify({
        artisanNetwork: '200+ skilled artisans',
        exportCountries: '12 countries (EU, US, Canada)',
        avgOrderValue: '₹12-18 lakh per order',
        onTimeDelivery: '94%',
      }),
    },
  });

  await prisma.venture.create({
    data: {
      userId: rajesh.id,
      name: 'FleetZen Technologies',
      tagline: 'AI-powered route optimization + driver productivity for mid-market logistics fleets in India',
      stage: 'Revenue / Traction',
      founded: 2022,
      hq: 'Bengaluru',
      regions: 'South + West India (expanding to NCR)',
      category: 'B2B SaaS / Logistics Tech',
      tags: JSON.stringify(['B2BSaaS', 'Logistics', 'RouteOptimization', 'SMBtoMidMarket']),
      arr: '₹10 Cr',
      customers: 42,
      retention: '86%',
      teamSize: 18,
      seeking: JSON.stringify(['Enterprise customer entry', 'Channel partners', 'Hiring']),
      offering: JSON.stringify(['Sales motion playbook', 'Churn reduction strategies', 'Field ops processes']),
      founder: 'Rajesh Kumar',
      cofounder: 'Priya Sharma',
    },
  });

  await prisma.venture.create({
    data: {
      userId: anita.id,
      name: 'HealthSync',
      tagline: 'Digital health records platform for tier-2/3 hospitals and clinics',
      stage: 'Seed',
      founded: 2023,
      hq: 'Pune',
      regions: 'Maharashtra, Karnataka',
      category: 'HealthTech / B2B SaaS',
      tags: JSON.stringify(['HealthTech', 'B2BSaaS', 'EMR', 'Hospitals']),
      arr: '₹2.5 Cr',
      customers: 28,
      retention: '92%',
      teamSize: 12,
      seeking: JSON.stringify(['Hospital network partnerships', 'Regulatory guidance (ABDM)', 'Product manager hiring']),
      offering: JSON.stringify(['Healthcare compliance playbook', 'Clinic onboarding scripts', 'Integration expertise']),
      founder: 'Dr. Anita Desai',
      cofounder: 'Vikram Patel',
    },
  });

  await prisma.venture.create({
    data: {
      userId: amit.id,
      name: 'FarmConnect',
      tagline: 'B2B marketplace connecting farmers directly with urban retailers',
      stage: 'Early Traction',
      founded: 2024,
      hq: 'Delhi',
      regions: 'NCR, Punjab, Haryana',
      category: 'AgriTech / Marketplace',
      tags: JSON.stringify(['AgriTech', 'Marketplace', 'B2B', 'FreshProduce']),
      arr: '₹1.2 Cr',
      customers: 85,
      retention: '78%',
      teamSize: 15,
      seeking: JSON.stringify(['Cold chain logistics partners', 'Retail chain intros', 'Working capital financing']),
      offering: JSON.stringify(['Farmer network building', 'Quality control processes', 'Last-mile delivery setup']),
      founder: 'Amit Singh',
      cofounder: 'Neha Gupta',
    },
  });

  await prisma.venture.create({
    data: {
      userId: sunita.id,
      name: 'EduTrack',
      tagline: 'Student performance analytics for coaching institutes and K-12 schools',
      stage: 'Revenue',
      founded: 2022,
      hq: 'Hyderabad',
      regions: 'South India',
      category: 'EdTech / B2B SaaS',
      tags: JSON.stringify(['EdTech', 'B2BSaaS', 'Analytics', 'K12']),
      arr: '₹4.8 Cr',
      customers: 156,
      retention: '89%',
      teamSize: 22,
      seeking: JSON.stringify(['Large school chain partnerships', 'Product expansion (assessment tools)', 'Sales leadership']),
      offering: JSON.stringify(['Institute sales playbook', 'Parent engagement strategies', 'Data analytics setup']),
      founder: 'Sunita Reddy',
      cofounder: 'Karthik Menon',
    },
  });

  await prisma.venture.create({
    data: {
      userId: sanjay.id,
      name: 'RetailOS',
      tagline: 'POS + inventory management for small retail chains (3-50 stores)',
      stage: 'Seed',
      founded: 2023,
      hq: 'Mumbai',
      regions: 'West India',
      category: 'Retail Tech / B2B SaaS',
      tags: JSON.stringify(['RetailTech', 'POS', 'Inventory', 'SMB']),
      arr: '₹3.2 Cr',
      customers: 67,
      retention: '84%',
      teamSize: 14,
      seeking: JSON.stringify(['Payment gateway partnerships', 'Franchise network access', 'Senior engineers']),
      offering: JSON.stringify(['Retail operations expertise', 'Multi-location setup', 'Billing integrations']),
      founder: 'Sanjay Mehta',
      cofounder: 'Pooja Shah',
    },
  });

  // Create community posts
  const post1 = await prisma.post.create({
    data: {
      authorId: rajesh.id,
      title: 'How do you approach enterprise sales without a dedicated BD team?',
      content: "We're at ₹10Cr ARR with SMB customers, but struggling to crack enterprise deals. Our product is ready but we lack the network and know-how for enterprise procurement cycles. How did you make this transition?",
      category: 'Sales/GTM',
      tags: JSON.stringify(['Enterprise', 'B2B', 'Sales']),
      likes: 24,
      awards: 3,
    },
  });

  const post2 = await prisma.post.create({
    data: {
      authorId: anita.id,
      title: 'Need advice on ABDM integration for health records platform',
      content: "Working on integrating with Ayushman Bharat Digital Mission. Has anyone gone through this? Looking for implementation partners or consultants who have done this before.",
      category: 'Regulatory/Legal',
      tags: JSON.stringify(['Healthcare', 'Compliance', 'ABDM']),
      likes: 15,
      awards: 1,
      isResolved: true,
    },
  });

  const post3 = await prisma.post.create({
    data: {
      authorId: amit.id,
      title: 'Looking for cold chain logistics partner recommendations',
      content: "Need reliable cold chain partners for fresh produce delivery in NCR. Our volumes are 5-10 tons daily. Would appreciate intros to companies you've worked with.",
      category: 'Partnerships',
      tags: JSON.stringify(['Logistics', 'ColdChain', 'B2B']),
      likes: 18,
      awards: 2,
    },
  });

  const post4 = await prisma.post.create({
    data: {
      authorId: sunita.id,
      title: 'How to structure commission for education sales reps?',
      content: "Hiring our first 3 sales reps for selling to schools. What's a fair base + commission structure? Our ACV is ₹2-3L. Should we do monthly or quarterly payouts?",
      category: 'Hiring/Team',
      tags: JSON.stringify(['Sales', 'Compensation', 'Hiring']),
      likes: 31,
      awards: 4,
      isResolved: true,
    },
  });

  const post5 = await prisma.post.create({
    data: {
      authorId: sanjay.id,
      title: 'Best way to handle payment gateway integration for SMBs?',
      content: "We need to integrate with multiple payment gateways. Should we build direct integrations or use a payment orchestration layer? Our customers are price-sensitive retailers.",
      category: 'Product/Tech',
      tags: JSON.stringify(['Payments', 'Integration', 'Tech']),
      likes: 22,
      awards: 2,
    },
  });

  // Create replies for post 1
  const reply1 = await prisma.reply.create({
    data: {
      authorId: priya.id,
      postId: post1.id,
      content: "We made this exact transition last year. Key learnings: 1) Get a champion inside the enterprise 2) Start with a pilot/POC 3) Hire a consultant who knows the procurement process 4) Be patient - 6-9 month sales cycles are normal.",
      likes: 12,
      awards: 2,
    },
  });

  await prisma.reply.create({
    data: {
      authorId: rajesh.id,
      postId: post1.id,
      parentId: reply1.id,
      content: "Thanks Priya! Did you use any specific framework for running POCs? And how did you structure pricing for pilots vs full deployment?",
      likes: 3,
    },
  });

  await prisma.reply.create({
    data: {
      authorId: vikram.id,
      postId: post1.id,
      content: "Don't hire BD too early. Instead, get your founder to do the first 5 enterprise deals. You'll learn the playbook and can then hire someone to scale it. We wasted 6 months with a BD hire who didn't understand our product.",
      likes: 18,
      awards: 1,
    },
  });

  // Replies for post 4
  await prisma.reply.create({
    data: {
      authorId: karthik.id,
      postId: post4.id,
      content: "We do 60% base + 40% commission with quarterly payouts. For ₹2-3L ACV, a ₹30-40K base with ₹20-25K variable works well. Pay quarterly to ensure they close multiple deals before getting commission.",
      likes: 15,
      awards: 3,
    },
  });

  await prisma.reply.create({
    data: {
      authorId: neha.id,
      postId: post4.id,
      content: "Also consider a small accelerator/kicker for overachievement. We do an extra 10% commission if they hit 120% of quota. Keeps top performers motivated.",
      likes: 9,
      awards: 1,
    },
  });

  // Create connections for Gagandeep
  await prisma.connection.create({
    data: {
      senderId: gagandeep.id,
      receiverId: priya.id,
      status: 'connected',
    },
  });

  await prisma.connection.create({
    data: {
      senderId: gagandeep.id,
      receiverId: vikram.id,
      status: 'connected',
    },
  });

  await prisma.connection.create({
    data: {
      senderId: gagandeep.id,
      receiverId: anita.id,
      status: 'pending',
    },
  });

  // Create sessions
  await prisma.session.create({
    data: {
      hostId: gagandeep.id,
      guestId: priya.id,
      title: 'GTM Strategy Discussion',
      date: 'Feb 12, 2026',
      time: '3:00 PM IST',
      duration: '45 mins',
      status: 'upcoming',
    },
  });

  await prisma.session.create({
    data: {
      hostId: gagandeep.id,
      guestId: vikram.id,
      title: 'Enterprise Sales Process',
      date: 'Feb 15, 2026',
      time: '11:00 AM IST',
      duration: '60 mins',
      status: 'upcoming',
    },
  });

  await prisma.session.create({
    data: {
      hostId: gagandeep.id,
      guestId: karthik.id,
      title: 'Payment Integration Advice',
      date: 'Feb 5, 2026',
      time: '2:00 PM IST',
      duration: '30 mins',
      status: 'completed',
      rating: 5,
    },
  });

  // Create activities for Gagandeep
  await prisma.activity.create({
    data: {
      userId: gagandeep.id,
      type: 'reply',
      icon: '💬',
      title: 'New reply on your ask',
      description: "Priya Sharma replied to 'How to approach enterprise sales...'",
      badge: 'New',
    },
  });

  await prisma.activity.create({
    data: {
      userId: gagandeep.id,
      type: 'award',
      icon: '🏆',
      title: 'Your answer was awarded',
      description: 'Received 2 awards on your reply about payment integrations',
      badge: 'Award',
    },
  });

  await prisma.activity.create({
    data: {
      userId: gagandeep.id,
      type: 'session',
      icon: '📅',
      title: 'Session completed',
      description: 'Completed session with Vikram Patel - gave 5⭐ rating',
    },
  });

  await prisma.activity.create({
    data: {
      userId: gagandeep.id,
      type: 'connection',
      icon: '🤝',
      title: 'New connection',
      description: 'Sunita Reddy accepted your connection request',
    },
  });

  await prisma.activity.create({
    data: {
      userId: gagandeep.id,
      type: 'trending',
      icon: '👍',
      title: 'Your ask received 15 upvotes',
      description: "'How to structure commission...' is trending in Hiring/Team",
      badge: 'Trending',
    },
  });

  // Create popular categories
  await prisma.popularCategory.createMany({
    data: [
      { name: 'Sales/GTM', count: 147, color: 'bg-blue-500' },
      { name: 'Funding', count: 98, color: 'bg-green-500' },
      { name: 'Hiring/Team', count: 132, color: 'bg-purple-500' },
      { name: 'Product/Tech', count: 114, color: 'bg-orange-500' },
      { name: 'Regulatory/Legal', count: 76, color: 'bg-red-500' },
      { name: 'Operations', count: 89, color: 'bg-yellow-500' },
    ],
  });

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
