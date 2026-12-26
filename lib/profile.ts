export const profile = {
  name: "MD. Masud Rana",
  jobTitle: "Software Engineer",
  email: "dev.masud4@gmail.com",
  phone: "01975483170",
  location: "Dhaka, Bangladesh",
  github: "https://github.com/themasud4",
  linkedin: "https://www.linkedin.com/in/masudrana45/",
  resume: "/Masud-Rana-CV.pdf",
  summary: "I build full-stack applications with Laravel, Vue.js and MySQL, with a focus on reliable APIs, maintainable architecture and practical business workflows. I enjoy solving complex problems and exploring AI-assisted development to improve my work.",
};

export const projects = [
  {
    slug: "dcms",
    name: "Digital Case Management System",
    shortName: "DCMS",
    category: "Government & public services",
    context: "Government of Bangladesh · ILO-funded",
    description: "A digital platform for labour dispute registration, case verification, mediation, court referrals and hearing management across government departments.",
    contributions: [
      "Laravel services and RESTful APIs for case registration, verification and officer assignment.",
      "Business rules, validation, permissions and cross-department workflows.",
      "Docker-based microservices, service communication and backend testing.",
    ],
    stack: ["Laravel", "Docker", "Microservices", "REST API"],
    featured: true,
  },
  {
    slug: "hrm",
    name: "HRM & Payroll Management",
    shortName: "HRM",
    category: "HR & finance",
    context: "Enterprise payroll application",
    description: "Employee payroll, salary processing, approval flows and dynamic fiscal-year income tax calculations.",
    contributions: [
      "Monthly payruns, allowances, deductions, increments, arrears and bonus calculations.",
      "PF/GF, net salary, approval workflows and payroll reporting.",
      "Dynamic Bangladesh income tax calculations with salary changes and advance tax adjustments.",
    ],
    stack: ["Laravel", "Blade", "MySQL", "Tailwind CSS"],
    featured: false,
  },
  {
    slug: "ecommerce",
    name: "Ecommerce Platform",
    shortName: "Commerce",
    category: "Retail & commerce",
    context: "Online retail application",
    description: "Product management, cart and checkout, order tracking, payment status and administrative operations.",
    contributions: [
      "Product, category, cart, checkout and order modules.",
      "Payment and delivery status workflows with admin controls.",
      "Customer purchase history, notifications and responsive interfaces.",
    ],
    stack: ["Laravel", "Bootstrap", "MySQL"],
    featured: false,
  },
  {
    slug: "garments",
    name: "Garments Management System",
    shortName: "Garments",
    category: "Business operations",
    context: "Garments business application",
    description: "Management software for production-related data, order tracking, employee records and operational reporting.",
    contributions: [
      "Laravel modules and Vue.js components for dynamic data forms.",
      "Database relationships, filters, search and reports.",
      "REST API integration, testing and feature improvements.",
    ],
    stack: ["Laravel", "Vue.js", "MySQL", "REST API"],
    featured: false,
  },
];

export const experience = [
  {
    company: "Intellier Limited",
    role: "Software Engineer",
    period: "Jul 2026 – Present",
    description: "Contributing to the ILO-funded Digital Case Management System for Bangladesh, working with Laravel and Docker-based microservices.",
    points: ["Developing REST APIs and secure case workflows", "Supporting service integration, validation and access control"],
    stack: ["Laravel", "Docker", "Microservices"],
  },
  {
    company: "Ekopii Ltd.",
    role: "Software Engineer",
    period: "Dec 2024 – Jun 2026",
    description: "Developed full-stack web applications and practical business modules using Laravel, MySQL and Vue.js.",
    points: ["Database design, API development and business logic", "Query optimization, testing and feature delivery"],
    stack: ["Laravel", "Vue.js", "MySQL"],
  },
  {
    company: "Code Thinker",
    role: "Junior Developer",
    period: "May 2024 – Dec 2024",
    description: "Supported development of Laravel web applications, resolving bugs and implementing frontend and database improvements.",
    points: ["Application logic and database operations", "GitHub-based collaboration and feature updates"],
    stack: ["PHP", "Laravel", "GitHub"],
  },
];

export const skills = [
  { title: "Full-stack development", technologies: ["PHP", "Laravel", "Vue.js", "Blade", "JavaScript", "HTML", "CSS"] },
  { title: "Architecture & data", technologies: ["REST API", "Microservices", "Docker", "MySQL", "Database Design", "RBAC"] },
  { title: "Frontend & tooling", technologies: ["Tailwind CSS", "Bootstrap", "Flowbite", "Git", "GitHub", "VS Code"] },
];
