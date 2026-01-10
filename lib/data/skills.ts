export interface Skill {
  id: string;
  category: string;
  name: string;
  proficiency: number; // 0-100
  icon?: string;
}

export const skills: Skill[] = [
  // Manual Testing
  { id: "manual-1", category: "Manual Testing", name: "Test Case Design", proficiency: 95 },
  { id: "manual-2", category: "Manual Testing", name: "Test Execution", proficiency: 95 },
  { id: "manual-3", category: "Manual Testing", name: "Bug Reporting", proficiency: 90 },
  { id: "manual-4", category: "Manual Testing", name: "Test Planning", proficiency: 88 },
  
  // API Testing
  { id: "api-1", category: "API Testing", name: "REST API Testing", proficiency: 92 },
  { id: "api-2", category: "API Testing", name: "Postman", proficiency: 90 },
  { id: "api-3", category: "API Testing", name: "API Documentation", proficiency: 85 },
  { id: "api-4", category: "API Testing", name: "Swagger/OpenAPI", proficiency: 88 },
  
  // Automation
  { id: "auto-1", category: "Automation", name: "Java", proficiency: 85 },
  { id: "auto-2", category: "Automation", name: "Selenium WebDriver", proficiency: 88 },
  { id: "auto-3", category: "Automation", name: "TestNG", proficiency: 82 },
  { id: "auto-4", category: "Automation", name: "Page Object Model", proficiency: 85 },
  
  // Performance Testing
  { id: "perf-1", category: "Performance Testing", name: "JMeter", proficiency: 80 },
  { id: "perf-2", category: "Performance Testing", name: "Load Testing", proficiency: 78 },
  { id: "perf-3", category: "Performance Testing", name: "Performance Analysis", proficiency: 75 },
  
  // Tools
  { id: "tool-1", category: "Tools", name: "JIRA", proficiency: 95 },
  { id: "tool-2", category: "Tools", name: "Postman", proficiency: 90 },
  { id: "tool-3", category: "Tools", name: "LambdaTest", proficiency: 85 },
  { id: "tool-4", category: "Tools", name: "Strapi CMS", proficiency: 80 },
  { id: "tool-5", category: "Tools", name: "Eclipse IDE", proficiency: 88 },
  { id: "tool-6", category: "Tools", name: "Git/GitHub", proficiency: 85 },
  { id: "tool-7", category: "Tools", name: "MySQL", proficiency: 80 },
];

export const skillCategories = ["Manual Testing", "API Testing", "Automation", "Performance Testing", "Tools"];

