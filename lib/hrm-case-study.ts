type Item = { title: string; text: string };

export const hrmCaseStudy = {
  name: "HRM & Payroll Management System",
  context: "HR and finance",
  role: "Full-stack Laravel developer",
  stack: ["Laravel 11", "PHP 8.2", "PostgreSQL", "Blade", "Alpine.js", "Tailwind CSS", "jQuery/Select2", "DomPDF", "Laravel Excel / PhpSpreadsheet"],
  overview: [
    "A web application that runs HR and payroll for staff working across multiple donor-funded projects. A salary can be charged fully to one project or split across shared projects.",
    "Every change that affects an employee’s money is calculated by the system, stored with a history, and approved before it takes effect.",
  ],
  modules: [
    {
      title: "Employees and contracts",
      points: [
        "Employee records, designations, projects and shared project assignments with percentage cost splits.",
        "Contract lifecycle: new contract, extension, reduction, amendment, primary project change, closure and separation.",
        "Every change is stored as an event, and each contract has an auto-generated reference number.",
        "Contract history page that allows corrections, and tracks whether each contract has been settled.",
      ],
    },
    {
      title: "Payroll",
      points: [
        "Salary setup and monthly payrun preparation, with salary sheet preview and export.",
        "Allowances, deductions, salary arrears, increments, change of salary and overtime logs.",
        "Leave-without-pay (LWP) adjustments and advance salary.",
        "Payslips sent by email, with a mail log showing delivery status.",
      ],
    },
    {
      title: "Bangladesh income tax",
      points: [
        "Dynamic yearly tax calculation that adjusts when salary changes during the year.",
        "Handles advance tax and investment rebates.",
        "Tax challan certificate and salary certificate in PDF and Excel.",
      ],
    },
    {
      title: "Provident Fund (PF) and Gratuity Fund (GF)",
      points: [
        "Transaction ledgers with imported opening balances, monthly contributions, interest, adjustments and encashment.",
        "Running fund balance (total amount − paid out), carried correctly across reporting periods.",
        "Individual, details and project-wise reports in PDF and Excel.",
      ],
    },
    {
      title: "Festival bonus",
      points: ["Bonus policy setup and a contract-wise bonus report, giving eligible, paid and balance amounts per employee."],
    },
    {
      title: "Access and approvals",
      points: [
        "Role and permission management, with permissions defined per module and per action.",
        "Project-level data scoping, so users only see employees in projects they’re allowed to see.",
        "Shared approval permissions for payroll and settlements.",
      ],
    },
  ],
  settlement: {
    intro: "A step-by-step wizard for employees leaving or finishing a contract.",
    steps: [
      { title: "Bonus statement", text: "Eligible bonus, bonuses already paid (with their payroll dates) and an HR reimbursement (+/−)." },
      { title: "Leave statement", text: "Leave eligibility from the leave policy. Days taken are imported from the HR system’s Excel exports (Time Off and Leave of Absence), and LWP is converted to an amount using daily CTC." },
      { title: "Insurance and adjustments", text: "For separation only: medical insurance premium, refund, short notice period deduction and training cost reimbursement." },
      { title: "Final statement", text: "Receivables, payables, PF and GF fund balances, and net take-home pay." },
    ] as Item[],
    safeguards: [
      { title: "Server-side checks", text: "The server recalculates every total and checks the figures for consistency, so the browser’s numbers are never trusted on their own." },
      { title: "Three-stage approval", text: "Finance → Recommend → Approve, inside the app or through secure one-time email links." },
      { title: "On approval", text: "The employee is closed, the contract is marked settled, and a PDF statement is produced." },
    ] as Item[],
  },
  engineering: [
    { title: "Single source of truth for calculations", text: "Reports and the final settlement use the same calculation code, so figures always match across screens." },
    { title: "Thin controllers, service layer and Form Request validation", text: "Business rules sit in dedicated services. Every input is checked on the server, including cross-checks between related figures." },
    { title: "Audit trail", text: "Contract events, approval history, and snapshots of every statement are stored with the settlement." },
    { title: "Database transactions and row locks", text: "Used for contract changes and approvals, to prevent double processing." },
    { title: "Consistent money handling", text: "Whole-Taka amounts, using the same rounding rule in the browser and on the server." },
  ] as Item[],
};
