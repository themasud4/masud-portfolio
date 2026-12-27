export const profile = {
  name: "MD. Masud Rana",
  jobTitle: "Software Engineer",
  company: "Intellier Limited",
  email: "dev.masud4@gmail.com",
  location: "Dhaka, Bangladesh",
  github: "https://github.com/themasud4",
  linkedin: "https://www.linkedin.com/in/masudrana45/",
  resume: "/Masud-Rana-CV.pdf",
  headline: "Full Stack Software Engineer",
  intro:
    "I’m Masud Rana. I design and develop secure, maintainable web applications for government and business, specialising in Laravel, Vue.js, RESTful APIs and Docker-based microservices.",
  about: [
    "I’m a full stack software engineer working mainly in PHP and Laravel. Most of what I build sits behind everyday operations: registering a labour dispute, running a monthly payroll, tracking an order from cart to delivery.",
    "That work depends on getting the rules right, so I pay close attention to validation, access control and approval steps. I care about clean, maintainable code and working closely with the team, and I’m interested in AI-assisted development practices.",
  ],
};

export const facts = [
  { label: "Current role", value: "Software Engineer, Intellier Limited" },
  { label: "Core technologies", value: "Laravel, Vue.js, MySQL, Docker" },
  { label: "Professional experience", value: "Since May 2024" },
  { label: "Languages", value: "English and Bangla" },
];

export type Project = {
  slug: string;
  name: string;
  context: string;
  description: string;
  flowLabel: string;
  flow: string[];
  contributions: string[];
  stack: string[];
  /** Path of the detailed project page, if there is one. */
  caseStudy?: string;
};

export const featuredProject: Omit<Project, "contributions"> & { contributions: { title: string; text: string }[] } = {
  slug: "dcms",
  name: "Digital Case Management System",
  context: "Government of Bangladesh · funded by the International Labour Organization (ILO)",
  description:
    "A microservice platform that takes a labour dispute from public registration to a court verdict. Cases go automatically to the right DIFE or DOL office or Labour Court, and every party can follow the same case record.",
  flowLabel: "How a case moves through the system",
  flow: ["Registration", "Officer verification", "Conciliation", "Court referral", "Verdict"],
  contributions: [
    {
      title: "Case workflow",
      text: "Built Laravel services and REST APIs for the whole case process: public registration, routing to an office or court, officer assignment, multi-officer verification, conciliation hearings, court referral, judge assignment and verdict. Every step is kept in the status history.",
    },
    {
      title: "Security and access",
      text: "Built the authentication service: RS256 JWT with refresh-token rotation, emailed one-time login codes and step-by-step account and browser blocking. Built role-based permissions limited to each user’s department, office or court, so each user sees only their own cases.",
    },
    {
      title: "Platform and quality",
      text: "Set up the services to talk to each other over RabbitMQ in Docker. Added a system-wide audit log, a role-scoped dashboard and a public case search. Wrote 331 automated PHPUnit tests covering every module.",
    },
  ],
  stack: ["Laravel", "PHP 8", "Microservices", "RabbitMQ", "Docker", "MySQL", "JWT (RS256)", "REST API", "PHPUnit"],
  caseStudy: "/work/dcms",
};

export const projects: Project[] = [
  {
    slug: "hrm",
    name: "HRM & Payroll Management",
    context: "HR and finance",
    description:
      "An HR and payroll system for an international development organization, covering employees, contracts, monthly payroll, PF/GF funds, Bangladesh income tax and final settlement, with multi-level approval workflows and audit-ready reports.",
    flowLabel: "From contract to final settlement",
    flow: ["Contract", "Salary setup", "Monthly payrun", "Tax and PF/GF", "Approval", "Final settlement"],
    contributions: [
      "Developed employee and contract lifecycle management covering extension, reduction, amendment, project change, closure and separation, with a full event history.",
      "Built monthly payruns with allowances, deductions, arrears, increments, overtime, leave-without-pay adjustments and payslips sent by email.",
      "Implemented Provident Fund and Gratuity Fund ledgers with opening balances, interest, encashment and running fund-balance reports.",
      "Built dynamic Bangladesh income tax calculations that adjust for salary changes and advance tax, plus tax challan and salary certificates.",
      "Created a multi-step final settlement wizard covering bonus, leave, insurance, notice period, PF/GF and net take-home pay. It has a three-stage approval flow (Finance → Recommend → Approve), email approval links and PDF statements.",
      "Added role-based access control with project-level data permissions, plus PDF and Excel exports for every report.",
    ],
    stack: ["Laravel", "PHP", "PostgreSQL", "Blade", "Alpine.js", "Tailwind CSS"],
    caseStudy: "/work/hrm-payroll",
  },
  {
    slug: "ecommerce",
    name: "Ecommerce Platform",
    context: "Online retail",
    description:
      "An online store with product management, cart and checkout, order tracking, payment status and admin operations.",
    flowLabel: "Order journey",
    flow: ["Product", "Cart", "Checkout", "Delivery"],
    contributions: [
      "Developed product, category, brand, cart, checkout, order and purchase history modules.",
      "Implemented payment and delivery status updates with admin controls.",
      "Improved customer interfaces and notification workflows.",
    ],
    stack: ["Laravel", "Bootstrap", "MySQL"],
  },
  {
    slug: "garments",
    name: "Garments Management System",
    context: "Manufacturing operations",
    description:
      "A business application for garments operations, supporting order tracking, production data, employee information and reporting.",
    flowLabel: "What it brings together",
    flow: ["Orders", "Production", "Employees", "Reports"],
    contributions: [
      "Developed Laravel modules and Vue.js components for dynamic business forms and data views.",
      "Implemented database relationships, search, filtering and reports.",
      "Created API-based communication and supported testing and bug fixing.",
    ],
    stack: ["Laravel", "Vue.js", "MySQL", "REST API"],
  },
];

export const experience = [
  {
    company: "Intellier Limited",
    role: "Software Engineer",
    period: "Jul 2026 – Present",
    points: [
      "Contribute to the ILO-funded Digital Case Management System for the Government of Bangladesh.",
      "Develop Laravel services and RESTful APIs in Docker-based microservices, with secure business logic, validation and service integration.",
      "Collaborate on case workflows, access control, testing and feature delivery.",
    ],
    stack: ["Laravel", "Docker", "Microservices"],
  },
  {
    company: "Ekopii Ltd.",
    role: "Software Engineer",
    period: "Dec 2024 – Jun 2026",
    points: [
      "Developed and maintained full stack applications using PHP, Laravel, MySQL, Vue.js and responsive UI frameworks.",
      "Built database structures, APIs and business logic, and supported optimization, testing and cross-functional delivery.",
    ],
    stack: ["Laravel", "Vue.js", "MySQL"],
  },
  {
    company: "Code Thinker",
    role: "Junior Developer",
    period: "May 2024 – Dec 2024",
    points: [
      "Supported Laravel application development, database operations, frontend updates and bug fixes.",
      "Used GitHub for version control and worked with senior developers on feature delivery.",
    ],
    stack: ["PHP", "Laravel", "GitHub"],
  },
];

export const skills = [
  {
    title: "Backend and APIs",
    description: "Laravel applications and RESTful services with clear validation and business logic.",
    technologies: ["PHP", "Laravel", "REST API", "Microservices", "RBAC"],
  },
  {
    title: "Frontend",
    description: "Responsive interfaces for forms, dashboards and data-heavy screens.",
    technologies: ["Vue.js", "Blade", "JavaScript", "Tailwind CSS", "Bootstrap", "Flowbite", "HTML", "CSS"],
  },
  {
    title: "Data",
    description: "Database structures, relationships and queries that support reporting.",
    technologies: ["MySQL", "Database design", "Query optimization"],
  },
  {
    title: "Delivery",
    description: "Containerised services, version control and testing as part of feature work.",
    technologies: ["Docker", "Git", "GitHub", "VS Code"],
  },
];

export const education = {
  degree: "B.Sc. in Computer Science & Engineering",
  school: "Bangladesh University of Business & Technology (BUBT)",
};
