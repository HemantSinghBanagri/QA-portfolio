export interface SprintLifecycle {
  phase: string;
  description: string;
  qaActivities: string[];
  duration: string;
}

export interface Ceremony {
  name: string;
  frequency: string;
  qaRole: string;
  description: string;
}

export const sprintLifecycle: SprintLifecycle[] = [
  {
    phase: "Sprint Planning",
    description: "Planning phase where user stories are discussed and estimated",
    qaActivities: [
      "Review user stories and acceptance criteria",
      "Identify test scenarios and requirements",
      "Estimate QA effort for each story",
      "Clarify edge cases and test data needs"
    ],
    duration: "2-4 hours"
  },
  {
    phase: "Sprint Development",
    description: "Development phase where features are being built",
    qaActivities: [
      "Create detailed test cases",
      "Prepare test data and test environment",
      "Review API documentation",
      "Early testing on dev branches (shift-left testing)"
    ],
    duration: "8-10 days"
  },
  {
    phase: "QA Execution",
    description: "Active testing phase of developed features",
    qaActivities: [
      "Execute functional and regression tests",
      "Perform API and integration testing",
      "Conduct exploratory testing",
      "Report and track bugs in JIRA",
      "Update test execution status"
    ],
    duration: "3-4 days"
  },
  {
    phase: "Sprint Review",
    description: "Demo of completed work to stakeholders",
    qaActivities: [
      "Present test results and quality metrics",
      "Demonstrate tested features",
      "Highlight any limitations or known issues",
      "Gather feedback for future sprints"
    ],
    duration: "1-2 hours"
  },
  {
    phase: "Sprint Retrospective",
    description: "Team reflection on process improvements",
    qaActivities: [
      "Share testing challenges and blockers",
      "Suggest process improvements",
      "Discuss automation opportunities",
      "Celebrate achievements and learnings"
    ],
    duration: "1 hour"
  },
  {
    phase: "Release Preparation",
    description: "Final checks before production release",
    qaActivities: [
      "Complete regression testing",
      "Performance and security validation",
      "Create release sign-off documentation",
      "Prepare release notes",
      "Smoke testing in staging environment"
    ],
    duration: "1-2 days"
  }
];

export const ceremonies: Ceremony[] = [
  {
    name: "Daily Standup",
    frequency: "Daily (15 mins)",
    qaRole: "Active Participant",
    description: "Share QA progress, blockers, and coordinate with team members on testing priorities"
  },
  {
    name: "Sprint Planning",
    frequency: "Bi-weekly (2-4 hours)",
    qaRole: "Co-planner",
    description: "Estimate QA effort, identify test scenarios, and plan testing strategy for upcoming sprint"
  },
  {
    name: "Sprint Review/Demo",
    frequency: "Bi-weekly (1-2 hours)",
    qaRole: "Presenter",
    description: "Demonstrate tested features, present quality metrics, and gather stakeholder feedback"
  },
  {
    name: "Sprint Retrospective",
    frequency: "Bi-weekly (1 hour)",
    qaRole: "Contributor",
    description: "Reflect on sprint, identify process improvements, and discuss automation opportunities"
  },
  {
    name: "Backlog Grooming",
    frequency: "Weekly (1 hour)",
    qaRole: "Reviewer",
    description: "Review upcoming user stories, refine acceptance criteria, and identify test requirements early"
  },
  {
    name: "Bug Triage",
    frequency: "As needed",
    qaRole: "Facilitator",
    description: "Prioritize bugs, assign severity, and coordinate with developers on bug resolution"
  }
];

