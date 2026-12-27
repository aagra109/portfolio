export type ExperienceItem = {
  role: string;
  company: string;
  companyUrl: string;
  location: string;
  duration: string;
  points: string[];
  skills: string[];
};

export const currentExperience: ExperienceItem = {
  role: "Software Engineer",
  company: "HubSpot",
  location: "Cambridge, Massachusetts",
  companyUrl: "https://www.hubspot.com/",
  duration: "August 2026 – Present",
  points: [
    "Integrated Breeze, HubSpot’s AI agent, into onboarding to tailor CRM pipelines and fields to each business. Among Breeze users who reached CRM setup, 85% accepted the recommendations.",
    "Engineered Breeze agent skills to orchestrate tool calls and dynamically generate interactive UI artifacts aligned with HubSpot’s design system, using evaluations to validate agent behavior and output consistency.",
    "Led a zero-downtime migration of task queue configuration to an independently deployable micro-frontend, removing a key dependency blocking the retirement of HubSpot’s legacy Tasks application.",
    "Developed features for HubSpot’s redesigned task creator using React and TypeScript, introducing custom field support and enabling subtask creation across 9 product surfaces within HubSpot Tasks, used by 200K daily active users.",
  ],
  skills: [
    "React",
    "TypeScript",
    "AI Agents",
    "Agent Skills",
    "Tool Calling",
    "LLM Evaluations",
    "Generative UI",
  ],
};

export const experiences: ExperienceItem[] = [
  currentExperience,
  {
    role: "Software Engineer",
    company: "SoftPoint",
    companyUrl: "https://softpoint.io/",
    location: "Scottsdale, Arizona",
    duration: "August 2025 – July 2026",
    points: [
      "Designed a multi-tenant SendGrid email service with 4 configurable templates shared across 3 enterprise financial applications processing 50K+ emails monthly, eliminating duplicate implementations.",
      "Authored repository-specific skills that instruct AI coding agents to follow architectural and coding conventions, run relevant checks, and verify their changes against business rules before code review.",
      "Automated pull request testing using GitHub Actions and Pest, replicating the CI environment locally with Docker to ensure consistent test execution across development environments.",
      "Configured centralized error tracking, custom alerts, and environment-specific monitoring using Sentry to accelerate production issue detection and resolution.",
      "Built end-to-end Playwright tests covering critical application workflows and integrated them into deployment pipelines to automate pre-release validation.",
    ],
    skills: [
      "SendGrid",
      "Agent Skills",
      "GitHub Actions",
      "Pest",
      "Docker",
      "Sentry",
      "Playwright",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "RoundTechSquare",
    companyUrl: "https://www.roundtechsquare.com/",
    location: "San Francisco, California",
    duration: "February 2025 – May 2025",
    points: [
      "Developed reusable React.js components with interactive charts styled using Tailwind CSS for admin reports.",
      "Created RESTful APIs using NestJS and TypeScript to retrieve and aggregate employee report data with advanced filtering capabilities, ensuring seamless integration with the frontend application.",
      "Analyzed MongoDB query patterns and implemented targeted indexes to improve data retrieval performance for employee reporting dashboards.",
    ],
    skills: ["React.js", "Tailwind CSS", "TypeScript", "NestJS", "MongoDB"],
  },
  {
    role: "Software Engineer Intern",
    company: "Celebal Technologies",
    companyUrl: "https://celebaltech.com/",
    location: "Katy, Texas",
    duration: "September 2024 – January 2025",
    points: [
      "Streamlined document processing using Azure Functions and Logic Apps to extract and store data, automating notifications and saving the accounting team 2 hours per week.",
      "Migrated 30+ APIs to Azure API Management with rate limiting and load balancing, improving performance and reliability.",
      "Built an employee training application using Node.js and Express, integrating Azure AD for authentication and Azure Key Vault for secret management.",
    ],
    skills: [
      "Azure Functions",
      "Logic Apps",
      "Azure API Management",
      "Node.js",
      "Express.js",
      "Azure AD",
      "Azure Key Vault",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "SoftPoint",
    companyUrl: "https://softpoint.io/",
    location: "Scottsdale, Arizona",
    duration: "May 2024 – August 2024",
    points: [
      "Reduced manual effort by 35% by developing a Next.js web automation tool that streamlined Kiosk application deployments to an FTP server and ensured version consistency across 2 global teams.",
      "Resolved performance bottlenecks in the settings dashboard by implementing Laravel's queue system for asynchronous processing, resulting in 30% faster API response times and improved user experience.",
      "Implemented Redis-based session management to improve authentication scalability and reduce average login response times to under 200 ms.",
      "Led frontend development for two critical web applications, utilizing React and TypeScript to deliver high-performance, user-friendly interfaces.",
    ],
    skills: ["Next.js", "Laravel", "Redis", "React", "TypeScript"],
  },
  {
    role: "Business Analyst",
    company: "Searce Inc.",
    companyUrl: "https://www.searce.com/",
    location: "Pune, India",
    duration: "January 2022 - July 2023",
    points: [
      "Built a client feedback analytics system with Python and BigQuery integration, enabling real-time reporting and statistical analysis that drove 25% higher client engagement.",
      "Designed a centralized license management portal using React and Redux, reducing manual operations by 40% while increasing customer satisfaction with automated provisioning and analytics dashboards.",
      "Created Google Data Studio dashboards for cross-functional analysis, enhancing reporting accuracy and security for internal and external stakeholders.",
    ],
    skills: ["Python", "BigQuery", "React", "AppScript"],
  },
];
