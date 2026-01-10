export interface Project {
  id: string;
  name: string;
  domain: "Web3" | "FinTech" | "Wallet" | "Admin Panel";
  role: string;
  responsibilities: string[];
  testTypes: string[];
  tools: string[];
  description: string;
  duration: string;
}

export const projects: Project[] = [
  {
    id: "build",
    name: "BUILD (Web3.0 Hub)",
    domain: "Web3",
    role: "QA Engineer",
    responsibilities: [
      "Developed and executed comprehensive test plans for Web3 functionalities including wallet integration, smart contract interactions, and blockchain transactions",
      "Performed end-to-end testing of NFT marketplace features, minting, and trading capabilities",
      "Validated cross-chain interoperability and cryptocurrency wallet connections",
      "Conducted security testing for blockchain transactions and smart contract vulnerabilities",
      "Collaborated with development team to ensure seamless integration of Web3 protocols"
    ],
    testTypes: [
      "Functional Testing",
      "Integration Testing",
      "Security Testing",
      "Compatibility Testing",
      "Performance Testing",
      "End-to-End Testing"
    ],
    tools: ["Selenium", "Java", "Postman", "JIRA", "LambdaTest", "Eclipse"],
    description: "A comprehensive Web3.0 platform featuring NFT marketplace, wallet integration, and blockchain transaction capabilities.",
    duration: "May 2023 - Present"
  },
  {
    id: "myipr",
    name: "MYIPR",
    domain: "Admin Panel",
    role: "QA Engineer",
    responsibilities: [
      "Designed and executed test cases for IPR (Intellectual Property Rights) management system",
      "Tested admin panel functionalities including user management, document processing, and workflow automation",
      "Performed database validation and data integrity testing",
      "Conducted regression testing for critical business workflows",
      "Validated role-based access control and security features"
    ],
    testTypes: [
      "Functional Testing",
      "Regression Testing",
      "Database Testing",
      "Security Testing",
      "User Acceptance Testing"
    ],
    tools: ["Manual Testing", "Postman", "JIRA", "MySQL", "Strapi"],
    description: "Intellectual Property Rights management system with comprehensive admin panel for document processing and workflow management.",
    duration: "Jan 2023 - Present"
  },
  {
    id: "myipr-marketplace",
    name: "MYIPR Marketplace",
    domain: "FinTech",
    role: "QA Engineer",
    responsibilities: [
      "Tested marketplace features including product listing, search, filtering, and transaction processing",
      "Validated payment gateway integration and financial transaction flows",
      "Performed security testing for sensitive financial data handling",
      "Conducted performance testing for high-traffic scenarios",
      "Tested mobile responsiveness and cross-browser compatibility"
    ],
    testTypes: [
      "Functional Testing",
      "Payment Gateway Testing",
      "Security Testing",
      "Performance Testing",
      "Cross-browser Testing",
      "Mobile Testing"
    ],
    tools: ["Selenium", "Postman", "JMeter", "JIRA", "LambdaTest"],
    description: "E-commerce marketplace platform with integrated payment processing and financial transaction capabilities.",
    duration: "Mar 2023 - Present"
  },
  {
    id: "kalp-auth",
    name: "KALP Auth & CMS",
    domain: "Admin Panel",
    role: "QA Engineer",
    responsibilities: [
      "Tested authentication and authorization flows including OAuth, JWT tokens, and session management",
      "Validated CMS functionalities for content creation, editing, and publishing workflows",
      "Performed security testing for authentication vulnerabilities",
      "Tested API endpoints for authentication and content management",
      "Conducted load testing for concurrent user sessions"
    ],
    testTypes: [
      "Functional Testing",
      "API Testing",
      "Security Testing",
      "Load Testing",
      "Regression Testing"
    ],
    tools: ["Postman", "JMeter", "JIRA", "Strapi", "Eclipse"],
    description: "Comprehensive authentication system with integrated CMS for content management and publishing.",
    duration: "Jun 2023 - Present"
  },
  {
    id: "zeecash",
    name: "Zee Cash",
    domain: "Wallet",
    role: "QA Engineer",
    responsibilities: [
      "Tested wallet functionalities including balance management, transaction history, and fund transfers",
      "Validated security features including biometric authentication and encryption",
      "Performed payment gateway integration testing",
      "Tested mobile app on iOS and Android platforms",
      "Conducted performance testing for transaction processing"
    ],
    testTypes: [
      "Functional Testing",
      "Mobile Testing",
      "Security Testing",
      "Payment Testing",
      "Performance Testing",
      "Usability Testing"
    ],
    tools: ["Selenium", "Postman", "Appium", "JIRA", "LambdaTest"],
    description: "Digital wallet application with secure transaction processing and multi-platform support.",
    duration: "Aug 2023 - Present"
  }
];

export const domains = ["All", "Web3", "FinTech", "Wallet", "Admin Panel"] as const;

