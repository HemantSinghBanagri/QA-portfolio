export interface Profile {
  name: string;
  title: string;
  summary: string;
  email: string;
  phone: string;
  linkedin: string;
  location: string;
  available: boolean;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  year: string;
  description?: string;
}

export const profile: Profile = {
  name: "Sharmila S",
  title: "Quality Analyst Engineer",
  summary: "Detail-oriented QA Engineer with 2.7+ years of experience in manual testing across web, mobile, and API applications. Strong expertise in test case design, execution, defect tracking, and UAT. Hands-on experience with API testing using Postman and basic web automation using Selenium (Java). Experienced in Agile environments, cross-browser testing, and performance testing with JMeter. Comfortable working with cross-functional teams and delivering quality releases.",
  email: "sharmila.s@example.com",
  phone: "+91 98765 43210",
  linkedin: "www.linkedin.com/in/sharmila-simons-5865b8247/",
  location: "India",
  available: true
};

export const experience: Experience[] = [
  {
    id: "1",
    company: "Kalp Digital",
    role: "QA Engineer",
    startDate: "May 2023",
    endDate: "Present",
    current: true,
    description: [
      "Lead QA efforts for multiple Web3 and FinTech projects including BUILD, MYIPR, and Zee Cash",
      "Developed and executed comprehensive test plans covering functional, security, and performance testing",
      "Implemented test automation framework using Java and Selenium WebDriver, reducing manual testing time by 40%",
      "Collaborated with development teams in Agile sprints, participating in daily standups, sprint planning, and retrospectives",
      "Performed API testing using Postman and validated backend integrations",
      "Conducted performance testing using JMeter to identify bottlenecks and ensure system scalability",
      "Reported and tracked bugs using JIRA, ensuring timely resolution and maintaining quality standards",
      "Mentored junior QA team members and contributed to process improvements"
    ]
  },
  {
    id: "2",
    company: "Mai Labs",
    role: "QA Intern",
    startDate: "Jan 2023",
    endDate: "May 2023",
    current: false,
    description: [
      "Assisted in manual testing of web applications and mobile apps",
      "Created detailed test cases and test scenarios based on requirements",
      "Participated in bug triage meetings and tracked defect lifecycle",
      "Learned automation testing basics using Selenium",
      "Collaborated with QA team to ensure timely release of features"
    ]
  }
];

export const education: Education[] = [
  {
    id: "1",
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Punjabi University",
    year: "2023",
    description: "Specialized in Software Development and Quality Assurance"
  }
];

