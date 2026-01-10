export interface TestCase {
  id: string;
  testCaseId: string;
  title: string;
  module: string;
  priority: "Critical" | "High" | "Medium" | "Low";
  status: "Pass" | "Fail" | "Blocked" | "Not Executed";
  lastExecuted: string;
}

export interface BugReport {
  id: string;
  bugId: string;
  title: string;
  severity: "Critical" | "High" | "Medium" | "Low";
  status: "Open" | "In Progress" | "Fixed" | "Closed" | "Rejected";
  module: string;
  reportedDate: string;
  assignedTo: string;
  description: string;
}

export interface TestPlan {
  id: string;
  planId: string;
  project: string;
  scope: string;
  testTypes: string[];
  startDate: string;
  endDate: string;
  status: "Draft" | "In Progress" | "Completed" | "On Hold";
  testCasesCount: number;
}

export interface RTM {
  id: string;
  requirementId: string;
  requirement: string;
  testCaseIds: string[];
  coverage: "Covered" | "Partially Covered" | "Not Covered";
  status: string;
}

export interface ReleaseSignOff {
  id: string;
  releaseVersion: string;
  releaseDate: string;
  testExecutionSummary: {
    total: number;
    passed: number;
    failed: number;
    blocked: number;
  };
  status: "Approved" | "Rejected" | "Pending";
  signedOffBy: string;
  notes: string;
}

export const testCases: TestCase[] = [
  { id: "1", testCaseId: "TC_001", title: "User Login with Valid Credentials", module: "Authentication", priority: "High", status: "Pass", lastExecuted: "2024-01-15" },
  { id: "2", testCaseId: "TC_002", title: "User Login with Invalid Credentials", module: "Authentication", priority: "High", status: "Pass", lastExecuted: "2024-01-15" },
  { id: "3", testCaseId: "TC_003", title: "Password Reset Functionality", module: "Authentication", priority: "Medium", status: "Pass", lastExecuted: "2024-01-14" },
  { id: "4", testCaseId: "TC_004", title: "Create New Wallet", module: "Wallet Management", priority: "Critical", status: "Pass", lastExecuted: "2024-01-16" },
  { id: "5", testCaseId: "TC_005", title: "Wallet Fund Transfer", module: "Wallet Management", priority: "Critical", status: "Pass", lastExecuted: "2024-01-16" },
  { id: "6", testCaseId: "TC_006", title: "NFT Minting Functionality", module: "Web3 Features", priority: "Critical", status: "Pass", lastExecuted: "2024-01-17" },
  { id: "7", testCaseId: "TC_007", title: "Smart Contract Interaction", module: "Web3 Features", priority: "High", status: "Pass", lastExecuted: "2024-01-17" },
  { id: "8", testCaseId: "TC_008", title: "Payment Gateway Integration", module: "Payments", priority: "Critical", status: "Pass", lastExecuted: "2024-01-18" },
  { id: "9", testCaseId: "TC_009", title: "Admin User Management", module: "Admin Panel", priority: "High", status: "Pass", lastExecuted: "2024-01-18" },
  { id: "10", testCaseId: "TC_010", title: "API Rate Limiting", module: "API Security", priority: "Medium", status: "Pass", lastExecuted: "2024-01-19" },
];

export const bugReports: BugReport[] = [
  {
    id: "1",
    bugId: "BUG_001",
    title: "Login fails with special characters in password",
    severity: "High",
    status: "Fixed",
    module: "Authentication",
    reportedDate: "2024-01-10",
    assignedTo: "Dev Team",
    description: "User login fails when password contains special characters like @#$%. Issue occurs on Chrome and Firefox browsers."
  },
  {
    id: "2",
    bugId: "BUG_002",
    title: "Wallet balance not updating after transaction",
    severity: "Critical",
    status: "Fixed",
    module: "Wallet Management",
    reportedDate: "2024-01-12",
    assignedTo: "Dev Team",
    description: "Wallet balance remains unchanged after successful fund transfer. Transaction is recorded but balance update fails."
  },
  {
    id: "3",
    bugId: "BUG_003",
    title: "NFT metadata not displaying correctly",
    severity: "Medium",
    status: "In Progress",
    module: "Web3 Features",
    reportedDate: "2024-01-14",
    assignedTo: "Dev Team",
    description: "NFT metadata (name, description, attributes) not rendering properly on marketplace listing page."
  },
  {
    id: "4",
    bugId: "BUG_004",
    title: "Payment gateway timeout error",
    severity: "High",
    status: "Open",
    module: "Payments",
    reportedDate: "2024-01-16",
    assignedTo: "Dev Team",
    description: "Payment gateway times out after 30 seconds during high traffic scenarios. Needs investigation for performance bottleneck."
  },
  {
    id: "5",
    bugId: "BUG_005",
    title: "Mobile app crashes on Android 10",
    severity: "Critical",
    status: "Fixed",
    module: "Mobile App",
    reportedDate: "2024-01-08",
    assignedTo: "Dev Team",
    description: "Application crashes immediately after launch on Android 10 devices. Works fine on Android 11+."
  },
  {
    id: "6",
    bugId: "BUG_006",
    title: "Admin panel role permissions not enforced",
    severity: "High",
    status: "Fixed",
    module: "Admin Panel",
    reportedDate: "2024-01-11",
    assignedTo: "Dev Team",
    description: "Users with limited roles can access admin features they shouldn't have permission for."
  },
];

export const testPlans: TestPlan[] = [
  {
    id: "1",
    planId: "TP_001",
    project: "BUILD Web3.0 Hub",
    scope: "Complete Web3 functionality including wallet integration, NFT marketplace, and smart contract interactions",
    testTypes: ["Functional", "Security", "Performance", "Integration"],
    startDate: "2024-01-01",
    endDate: "2024-01-31",
    status: "In Progress",
    testCasesCount: 150
  },
  {
    id: "2",
    planId: "TP_002",
    project: "MYIPR Marketplace",
    scope: "E-commerce functionality, payment gateway, and user management",
    testTypes: ["Functional", "Payment Gateway", "Security", "Performance"],
    startDate: "2024-01-15",
    endDate: "2024-02-15",
    status: "In Progress",
    testCasesCount: 200
  },
  {
    id: "3",
    planId: "TP_003",
    project: "Zee Cash Wallet",
    scope: "Wallet features, transaction processing, and mobile app testing",
    testTypes: ["Functional", "Mobile", "Security", "Performance"],
    startDate: "2023-12-01",
    endDate: "2024-01-15",
    status: "Completed",
    testCasesCount: 180
  },
];

export const rtm: RTM[] = [
  { id: "1", requirementId: "REQ_001", requirement: "User should be able to login with valid credentials", testCaseIds: ["TC_001"], coverage: "Covered", status: "Implemented" },
  { id: "2", requirementId: "REQ_002", requirement: "User should be able to create and manage digital wallet", testCaseIds: ["TC_004", "TC_005"], coverage: "Covered", status: "Implemented" },
  { id: "3", requirementId: "REQ_003", requirement: "System should support NFT minting and trading", testCaseIds: ["TC_006", "TC_007"], coverage: "Covered", status: "Implemented" },
  { id: "4", requirementId: "REQ_004", requirement: "Payment gateway integration for financial transactions", testCaseIds: ["TC_008"], coverage: "Covered", status: "Implemented" },
  { id: "5", requirementId: "REQ_005", requirement: "Admin panel for user and content management", testCaseIds: ["TC_009"], coverage: "Covered", status: "Implemented" },
  { id: "6", requirementId: "REQ_006", requirement: "API security and rate limiting", testCaseIds: ["TC_010"], coverage: "Covered", status: "Implemented" },
];

export const releaseSignOffs: ReleaseSignOff[] = [
  {
    id: "1",
    releaseVersion: "v2.1.0",
    releaseDate: "2024-01-20",
    testExecutionSummary: { total: 150, passed: 142, failed: 5, blocked: 3 },
    status: "Approved",
    signedOffBy: "QA Lead",
    notes: "All critical bugs fixed. Performance metrics within acceptable range. Ready for production release."
  },
  {
    id: "2",
    releaseVersion: "v2.0.5",
    releaseDate: "2024-01-10",
    testExecutionSummary: { total: 120, passed: 118, failed: 2, blocked: 0 },
    status: "Approved",
    signedOffBy: "QA Lead",
    notes: "Minor issues fixed. All high priority test cases passed."
  },
  {
    id: "3",
    releaseVersion: "v1.9.8",
    releaseDate: "2023-12-28",
    testExecutionSummary: { total: 100, passed: 95, failed: 3, blocked: 2 },
    status: "Approved",
    signedOffBy: "QA Lead",
    notes: "Release approved with known minor issues documented for next release."
  },
];

