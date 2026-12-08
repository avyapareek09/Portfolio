/**
 * Portfolio Content Configuration
 * ---------------------------------------------------------------------------
 * Update this file anytime to add new projects, screenshots, links, or
 * certifications and redeploy.
 */

export const siteMeta = {
  brandWordmark: 'Avya Pareek',
  fullName: 'Avya Pareek',
  pageTitle: 'Avya Pareek — Portfolio',
  metaDescription:
    'BCA student interested in data analytics, technology and business solutions.',
  positioning:
    'BCA student • Aspiring Data Analyst • Technology and Business Solutions',
  educationNote: 'BCA · JECRC University · Jaipur · Class of 2027',
};

export const navigationLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export const heroContent = {
  headline: 'Building ideas with data, technology & curiosity.',
  introduction:
    "Hi, I'm Avya Pareek. I'm a BCA student interested in data analytics, technology and business solutions. I enjoy exploring data, building practical projects and learning how technology can solve real-world problems.",
  primaryCta: { label: 'Explore my work', href: '#projects' },
  secondaryCta: { label: 'Get in touch', href: '#contact' },
  artwork: {
    src: '/images/hero-sculpture.jpg',
    alt: 'Minimalist galaxy-inspired sculptural composition featuring an iridescent violet planetary sphere, midnight stone arch, and frosted astral glass disc on a deep space obsidian background.',
  },
};

export const aboutContent = {
  eyebrow: 'About',
  heading: 'Grounded in curiosity, analytical structure & practical problem-solving.',
  paragraphs: [
    "I'm currently pursuing my Bachelor of Computer Applications at JECRC University, Jaipur. My interests lie at the intersection of data, technology and business. I enjoy working with datasets, creating dashboards, managing databases and exploring how software can improve business processes. I'm continuously developing my skills through practical projects and independent learning.",
  ],
  careerInterests: [
    'Data Analytics',
    'Business Intelligence',
    'Database Management',
    'Business Operations',
    'Full Stack Development',
  ],
  education: [
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'JECRC University, Jaipur',
      timeline: 'Expected Graduation: 2027',
      status: 'Currently Pursuing',
      notes:
        'Focusing on database management, data visualization, foundational programming, and applying technology to business operations.',
    },
  ],
};

/**
 * Honest skill grouping without fabricated percentages or progress bars.
 */
export const skillGroups = [
  {
    category: 'Data Analytics',
    summary: 'Exploring datasets and communicating patterns through structured reports.',
    items: [
      { name: 'Power BI', level: 'Basic', stage: 'Used in project' },
      { name: 'Tableau', level: 'Basic', stage: 'Used in project' },
      { name: 'Microsoft Excel', level: 'Basic', stage: 'Foundational' },
    ],
  },
  {
    category: 'Programming',
    summary: 'Core scripting and front-end web fundamentals.',
    items: [
      { name: 'Python', level: 'Basic', stage: 'Used in project' },
      { name: 'HTML', level: 'Foundational', stage: 'Foundational' },
      { name: 'CSS', level: 'Foundational', stage: 'Foundational' },
      { name: 'JavaScript', level: 'Foundational', stage: 'Foundational' },
    ],
  },
  {
    category: 'Database',
    summary: 'Designing schemas, writing structured queries, and organizing records.',
    items: [
      { name: 'MySQL', level: 'Project experience', stage: 'Used in project' },
      { name: 'SQL', level: 'Project experience', stage: 'Used in project' },
      { name: 'Database Management', level: 'Foundational', stage: 'Used in project' },
    ],
  },
  {
    category: 'Backend & Development Concepts',
    summary: 'Learning how web applications, APIs, and version control fit together.',
    items: [
      { name: 'Flask', level: 'Learning concept', stage: 'Currently learning' },
      { name: 'REST APIs', level: 'Learning concept', stage: 'Currently learning' },
      { name: 'Git', level: 'Foundational', stage: 'Foundational' },
      { name: 'GitHub', level: 'Foundational', stage: 'Foundational' },
    ],
  },
];

/**
 * Featured Case Studies
 */
export const projects = [
  {
    number: '01',
    id: 'power-bi-sales-dashboard',
    title: 'Power BI Sales Dashboard',
    status: 'Featured Case Study',
    summary:
      'An interactive 2025 sales analysis dashboard developed in Microsoft Power BI featuring KPI summary cards (Total Sales, Total Orders, Total Quantity, Total Profit), regional and product-level breakdowns, a date trend chart, and interactive slicers.',
    tools: ['Power BI', 'Data Visualization', 'Sales Analytics'],
    goal:
      'Explore sales information and organize key metrics into an interactive visual report with Product, Category, and Date filters for clearer business review.',
    highlights:
      'KPI cards for Total Sales, Total Orders, Total Quantity, and Total Profit alongside Sales by Region, Sales by Category, Product-wise Sales, and Total Sales by Date visuals.',
    screenshot: {
      src: '/images/projects/powerbi-sales-dashboard.png',
      alt: 'Power BI Sales Analysis Dashboard 2025 showing Total Sales, Total Orders, Total Quantity, and Total Profit KPI cards, Sales by Region, Sales by Category, Product-wise Sales, Total Sales by Date, and interactive Product, Date, and Category slicers.',
    },
    links: {
      repoLabel: null,
      repoUrl: null,
    },
  },
  {
    number: '02',
    id: 'mysql-student-database',
    title: 'MySQL Student Database Management',
    status: 'Featured Case Study',
    summary:
      'A MySQL database project involving approximately 500 student records. Demonstrates database creation, CRUD operations and SQL queries.',
    tools: ['MySQL', 'SQL', 'Database Management'],
    goal:
      'Structure and manage student records reliably in a relational database supporting core create, read, update, and delete workflows.',
    dataInput:
      'Approximately 500 student records organized for relational storage and structured SQL querying.',
    highlights:
      'Covers database creation, table structuring, CRUD operations (INSERT, SELECT, UPDATE, DELETE), and analytical SQL queries.',
    overviewPoints: [
      { label: 'Records Managed', value: '~500 student records' },
      { label: 'Core Operations', value: 'Database creation & CRUD workflows' },
      { label: 'Query Focus', value: 'Structured SQL filtering & retrieval' },
    ],
    screenshot: {
      src: null,
      alt: 'MySQL Student Database Management project overview',
    },
    links: {
      repoLabel: null,
      repoUrl: null,
    },
  },
  {
    number: '03',
    id: 'tableau-superstore-dashboard',
    title: 'AI Retail Sales Dashboard (Tableau & Web Interface)',
    status: 'Featured Case Study',
    summary:
      'A retail sales analytics project built using Python, MySQL, SQL queries, and Tableau dashboards, paired with a local web interface to explore category performance, regional sales and profit, top 10 products, and monthly quantity trends.',
    tools: ['Tableau', 'Python', 'MySQL', 'SQL', 'Data Visualization'],
    goal:
      'Analyze retail sales data across categories, regions, and top-performing products, and present insights through an interactive Tableau dashboard and web landing view.',
    dataInput:
      'Retail sales records across Technology, Furniture, and Office Supplies covering West, East, Central, and South regions.',
    highlights:
      'Combines Sales by Category, Sales by Region, Profit by Region, Top 10 Products, and Monthly Sales Trend charts in Tableau with a web front-end view.',
    screenshots: [
      {
        label: 'Tableau Dashboard',
        src: '/images/projects/tableau-retail-dashboard.jpg',
        alt: 'Tableau AI Retail Sales Dashboard showing Sales by Category, Sales by Region, Profit by Region, Top 10 Products, and Monthly Sales Trend.',
      },
      {
        label: 'Web Interface (localhost)',
        src: '/images/projects/tableau-retail-webapp.jpg',
        alt: 'Web front-end landing page for the AI Retail Sales Dashboard built with Python, MySQL, SQL, and Tableau.',
      },
    ],
    links: {
      repoLabel: null,
      repoUrl: null,
    },
  },
];

/**
 * Secondary Educational Concept Showcase
 * Communicates familiarity with how REST APIs, Flask, and MySQL connect.
 * Explicitly labelled as conceptual learning — not a deployed project.
 */
export const apiShowcase = {
  eyebrow: 'Technical Concept Showcase',
  title: 'Understanding How Web Applications Connect to Data',
  description:
    'Alongside analytics and databases, I am learning how backend services connect user interfaces to structured data using REST principles, Flask, and MySQL.',
  badge: 'Learning Concept · Not a Deployed Project',
  flowSteps: [
    { label: 'Frontend', detail: 'User interface requests data' },
    { label: 'REST API', detail: 'HTTP route & JSON contract' },
    { label: 'Flask Backend', detail: 'Python request handling' },
    { label: 'MySQL Database', detail: 'Structured SQL query' },
    { label: 'Response', detail: 'JSON returned to client' },
  ],
  methods: [
    { verb: 'GET', purpose: 'Retrieve records' },
    { verb: 'POST', purpose: 'Create a record' },
    { verb: 'PUT', purpose: 'Update a record' },
    { verb: 'DELETE', purpose: 'Remove a record' },
  ],
  sampleRequest: `GET /api/students?limit=2\nAccept: application/json`,
  sampleResponse: `{\n  "status": "ok",\n  "count": 2,\n  "records": [\n    { "student_id": 101, "program": "BCA" },\n    { "student_id": 102, "program": "BCA" }\n  ]\n}`,
};

/**
 * Verified Certifications
 */
export const certifications = [
  {
    id: 'deloitte-data-analytics',
    issuer: 'Deloitte · Issued by Forage',
    title: 'Data Analytics Job Simulation',
    status: 'Completed',
    verified: true,
    date: 'April 8, 2026',
    credentialUrl: '/images/certs/deloitte-data-analytics.jpg',
    credentialLabel: 'View certificate · Code: pg6tsngNWqLA5cuKA',
    note: 'Completed practical tasks in Data analysis and Forensic technology (March 2026 – April 2026).',
  },
  {
    id: 'deloitte-cyber',
    issuer: 'Deloitte · Issued by Forage',
    title: 'Cyber Job Simulation',
    status: 'Completed',
    verified: true,
    date: 'April 18, 2026',
    credentialUrl: '/images/certs/deloitte-cyber.jpg',
    credentialLabel: 'View certificate · Code: 7vQoSoGPfnkAY2PxL',
    note: 'Completed practical tasks in Cyber security (April 2026).',
  },
];

export const contactContent = {
  eyebrow: 'Contact',
  headline: "Let's make something meaningful.",
  supportingCopy:
    "Have an opportunity, idea or project in mind? I'd love to connect.",
  email: 'avyapareek09@gmail.com',
  socialLinks: [
    {
      platform: 'LinkedIn',
      placeholder: 'linkedin.com/in/avyapareek',
      url: 'https://www.linkedin.com/in/avyapareek/',
    },
    {
      platform: 'GitHub',
      placeholder: 'github.com/avyapareek09',
      url: 'https://github.com/avyapareek09',
    },
  ],
};
