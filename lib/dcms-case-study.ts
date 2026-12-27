export const dcmsCaseStudy = {
  name: "Digital Case Management System",
  context: "Government of Bangladesh · funded by the International Labour Organization (ILO)",
  role: "Backend developer",
  stack: ["Laravel", "PHP 8", "Microservices", "RabbitMQ", "Docker", "MySQL", "JWT (RS256)", "REST API", "PHPUnit"],
  overview: [
    "A labour-dispute platform used by DIFE, DOL and the Labour Courts. It takes a dispute from public registration to a court verdict.",
    "Cases go automatically to the right DIFE or DOL office or Labour Court, and every party can follow the same case record.",
  ],
  architecture: {
    intro: "Five Laravel microservices run in Docker and talk to each other over RabbitMQ RPC.",
    gateway: "API gateway",
    bus: "RabbitMQ RPC",
    services: ["Master data", "Cases", "Users", "Files"],
  },
  lifecycle: {
    intro: "Every step is kept in the status history, and a 20-day timeline tracks overdue cases.",
    steps: [
      { title: "Registration", text: "The public registers a dispute, and rules route it by case section and location." },
      { title: "Officer verification", text: "Officers are assigned, and more than one officer can verify a case." },
      { title: "Conciliation", text: "Conciliation hearings are numbered and recorded on the case." },
      { title: "Court referral", text: "The case is referred to a Labour Court and a judge is assigned." },
      { title: "Verdict", text: "The court’s verdict is recorded on the same case record." },
    ],
  },
  modules: [
    {
      title: "Authentication",
      points: [
        "RS256 JWT with a published key set (JWKS), and refresh-token rotation that detects reuse.",
        "One-time login codes by email and invitation-based onboarding.",
        "Step-by-step account and browser blocking against brute-force attacks.",
      ],
    },
    {
      title: "Role-based access control",
      points: [
        "Access limited to each user’s department, office or court, so each user sees only their own cases.",
        "Permissions generated from the menu configuration.",
        "Protections that stop users from giving themselves more rights.",
      ],
    },
    {
      title: "Audit log",
      points: [
        "Records who changed what, with old and new values and secrets kept hidden.",
        "A full audit view for each case.",
      ],
    },
    {
      title: "Dashboard and public search",
      points: [
        "A dashboard API scoped to each user’s role.",
        "A public case search by tracking number that returns only public fields.",
      ],
    },
  ],
  testing: {
    intro: "PHPUnit feature tests across the master-data, user and case services.",
    figures: [
      { value: "331", label: "feature tests" },
      { value: "2,600+", label: "assertions" },
      { value: "3", label: "services covered" },
    ],
  },
};
