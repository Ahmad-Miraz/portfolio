export interface ExperienceItem {
  role: string;
  company: string;
  companyNote?: string;
  location: string;
  period: string;
  current?: boolean;
  highlights: {
    label: string;
    detail: string;
  }[];
  tags: string[];
}

export interface ProjectItem {
  title: string;
  subtitle: string;
  organization: string;
  /** End client the project was delivered for, when different from the employer. */
  client?: string;
  period: string;
  category: "Enterprise Systems" | "Mobile Apps";
  role: string;
  summary: string;
  tech: string[];
  outcomes: string[];
}

export interface SkillGroup {
  title: string;
  icon: "server" | "code" | "briefcase" | "database" | "filetext" | "qa";
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  year: string;
  badge: string;
}

export interface ReferenceItem {
  name: string;
  designation: string;
  institution: string;
  phone: string;
  email: string;
}

export const cvData = {
  personal: {
    name: "Md. Miraj Hossain",
    shortName: "Miraj Hossain",
    initials: "MH",
    title: "Software Support Engineer & IT Professional",
    tagline:
      "Bridging enterprise IT operations, statutory VAT & distribution systems, MySQL data integrity, and cross-platform Flutter applications.",
    location: "Dhaka, Bangladesh",
    phones: ["+880 1301972616", "+880 1521503442"],
    primaryPhone: "+880 1301972616",
    email: "ahmad.miraz642@gmail.com",
    // Surfaced as clickable links on the portfolio, the /cv page and the PDF.
    linkedinUrl: "https://www.linkedin.com/in/mirajhossain-dev/",
    githubUrl: "https://github.com/Ahmad-Miraz",
    photoPath: "/profile.jpg",
    cvPdfPath: "/Md_Miraj_Hossain_CV.pdf",
    availability: "Open to Enterprise IT, Software Support & Engineering Roles",
  },
  summary:
    "Results-driven IT professional and Software Support Engineer with extensive experience in enterprise IT systems support, software implementation, and application maintenance. Adept at bridging technical operations with business requirements, offering solid expertise in VAT software solutions, sales & distribution systems, mobile application development, advanced data management, and system troubleshooting. Proven track record in preparing technical documentation, formulating Standard Operating Procedures (SOPs), conducting corporate user training, and ensuring high system availability.",
  metrics: [
    { label: "Current Role", value: "Software Support Engineer", note: "Newgen Technology Ltd." },
    { label: "Core Focus", value: "Enterprise Systems", note: "vatXpert & Sales Care" },
    { label: "App Engineering", value: "Flutter & Spring Boot", note: "Mobile & Backend Stack" },
    { label: "Education", value: "BSc in CSE", note: "University of Asia Pacific, 2023" },
  ],
  coreTechStack: ["Java", "Spring Boot", "Flutter", "MySQL", "MS Office", "MS Excel"],
  skillGroups: [
    {
      title: "Technical Support & IT Operations",
      icon: "server",
      skills: [
        "Enterprise IT Systems Support",
        "Incident Troubleshooting",
        "Deployment",
        "Root Cause Analysis",
      ],
    },
    {
      title: "Programming Languages & Frameworks",
      icon: "code",
      skills: ["Java", "Spring Boot", "Dart", "Flutter", "Riverpod", "GetX"],
    },
    {
      title: "Business Software Expertise",
      icon: "briefcase",
      skills: [
        "vatXpert (VAT Compliance & Statutory Management)",
        "Sales Care (Sales & Distribution Management System)",
      ],
    },
    {
      title: "Advanced Data Management & Tools",
      icon: "database",
      skills: [
        "Microsoft Excel (Data Analysis, Pivot Tables, Advanced Reporting)",
        "MySQL",
        "Postman",
        "Jira",
        "Git & GitHub",
        "Google Workspace",
      ],
    },
    {
      title: "Documentation & Training",
      icon: "filetext",
      skills: [
        "System Requirement Specifications (SRS)",
        "Standard Operating Procedures (SOPs)",
        "User Manuals",
        "Corporate User Training",
      ],
    },
    {
      title: "QA, Analysis & Implementation",
      icon: "qa",
      skills: [
        "Software Implementation",
        "Software QA",
        "Requirement Analysis",
        "Technical Documentation Writing",
      ],
    },
  ] satisfies SkillGroup[],
  experience: [
    {
      role: "Software Support Engineer",
      company: "Newgen Technology Limited",
      companyNote: "Sister concern of Babylon Group",
      location: "Dhaka, Bangladesh",
      period: "January 2024 – Present",
      current: true,
      highlights: [
        {
          label: "Support & Troubleshooting",
          detail:
            "Provide enterprise IT systems support, troubleshooting incidents, system bugs and inventory discrepancies through root cause analysis.",
        },
        {
          label: "Implementation",
          detail:
            "Lead end-to-end implementation, configuration and deployment of business applications for clients.",
        },
        {
          label: "Data Integrity",
          detail:
            "Monitor MySQL queries to keep sales, inventory and statutory data accurate.",
        },
        {
          label: "Training & Documentation",
          detail:
            "Conduct user training and prepare SOPs, User Manuals and SRS documents; collaborate with the team via Jira/Git.",
        },
      ],
      tags: ["vatXpert", "Sales Care", "MySQL", "Root Cause Analysis", "SOP / SRS", "Jira & Git"],
    },
    {
      role: "Flutter Developer",
      company: "Bengal Tech Valley Limited",
      location: "Dhaka, Bangladesh",
      period: "May 2023 – December 2023",
      highlights: [
        {
          label: "Mobile Development",
          detail:
            "Developed cross-platform Android/iOS applications using Flutter and Dart.",
        },
        {
          label: "State Management",
          detail:
            "Implemented app architecture with Riverpod and GetX state management.",
        },
        {
          label: "Feature Integration",
          detail:
            "Integrated YouTube videos/reels, e-commerce features, dynamic product listings and order processing.",
        },
      ],
      tags: ["Flutter", "Dart", "Riverpod", "GetX", "Android & iOS", "E-commerce"],
    },
    {
      role: "Software Engineer Intern",
      company: "Tiger Tech Limited",
      location: "Dhaka, Bangladesh",
      period: "February 2023 – April 2023",
      highlights: [
        {
          label: "Testing & Debugging",
          detail:
            "Assisted in software testing and debugging of web applications.",
        },
        {
          label: "Maintenance",
          detail:
            "Maintained web application components to support backend and frontend synchronization.",
        },
      ],
      tags: ["Web Testing", "Debugging", "Frontend & Backend Sync"],
    },
  ] satisfies ExperienceItem[],
  projects: [
    {
      title: "vatXpert",
      subtitle: "VAT Management Software",
      organization: "Newgen Technology Limited",
      period: "2026 – Present",
      category: "Enterprise Systems",
      role: "Implementation, configuration and troubleshooting lead",
      summary:
        "Enterprise statutory VAT compliance and corporate VAT management platform deployed across client organizations.",
      tech: ["Enterprise Deployment", "MySQL", "Statutory VAT Compliance", "SOP & Training"],
      outcomes: [
        "Led end-to-end client implementation, configuration, and production rollout.",
        "Resolved operational incidents and maintained high statutory data accuracy.",
      ],
    },
    {
      title: "Sales Care",
      subtitle: "Sales & Distribution System",
      organization: "Newgen Technology Limited",
      period: "2024 – Present",
      category: "Enterprise Systems",
      role: "Application support, maintenance and bug resolution",
      summary:
        "Supply chain workflows and inventory management system powered by continuous MySQL query monitoring for data integrity.",
      tech: ["MySQL", "Supply Chain Workflows", "Inventory Systems", "Root Cause Analysis"],
      outcomes: [
        "Monitored MySQL queries to prevent sales and inventory discrepancies.",
        "Delivered timely bug resolution, user manuals, and corporate user training.",
      ],
    },
    {
      title: "Audit Pulse",
      subtitle: "Audit Tracking System",
      organization: "Newgen Technology Limited",
      client: "BRAC",
      period: "September 2025 – Present",
      category: "Enterprise Systems",
      role: "Implementation, configuration and support",
      summary:
        "Centralized digital platform for planning, monitoring and tracking internal and external audits across departments, subsidiaries and projects — improving transparency, accountability and operational efficiency.",
      tech: ["Enterprise Deployment", "MySQL", "Audit Planning & Tracking", "Reporting & Dashboards"],
      outcomes: [
        "Provides a centralized audit management solution across the organization.",
        "Improves efficiency through structured planning and monitoring.",
        "Ensures compliance with organizational and regulatory audit requirements.",
        "Enables real-time tracking and reporting of audits.",
      ],
    },
    {
      title: "C&F Billing",
      subtitle: "Secure Logistics Financial Management",
      organization: "Newgen Technology Limited",
      period: "January 2026 – Present",
      category: "Enterprise Systems",
      role: "Implementation, configuration and support",
      summary:
        "Streamlines clearing and forwarding operations with dynamic threshold-based routing, financial reconciliation and cryptographic audit trails.",
      tech: [
        "MySQL",
        "Threshold-based Routing",
        "Financial Reconciliation",
        "Cryptographic Audit Trails",
      ],
      outcomes: [
        "Automates clearing and forwarding billing through dynamic threshold-based routing.",
        "Supports financial reconciliation backed by cryptographic audit trails.",
      ],
    },
    {
      title: "Anna Mary",
      subtitle: "Parenting Mobile App",
      organization: "Bengal Tech Valley Limited",
      period: "2023",
      category: "Mobile Apps",
      role: "Flutter Mobile Developer",
      summary:
        "Feature-rich cross-platform parenting mobile application combining rich media reels with integrated e-commerce.",
      tech: ["Flutter", "Dart", "Riverpod", "YouTube Integration"],
      outcomes: [
        "Built clean reactive state flows using Riverpod architecture.",
        "Integrated YouTube videos/reels alongside in-app e-commerce capabilities.",
      ],
    },
    {
      title: "Naturo",
      subtitle: "E-commerce Mobile App",
      organization: "Bengal Tech Valley Limited",
      period: "2023",
      category: "Mobile Apps",
      role: "Flutter Mobile Developer",
      summary:
        "Complete cross-platform e-commerce mobile app with dynamic product catalogs and smooth order processing.",
      tech: ["Flutter", "Dart", "GetX", "Order Processing"],
      outcomes: [
        "Implemented dynamic product listings and end-to-end checkout workflows.",
        "Structured navigation and state management with GetX for fast responsiveness.",
      ],
    },
  ] satisfies ProjectItem[],
  education: [
    {
      degree: "BSc in Computer Science and Engineering (CSE)",
      institution: "University of Asia Pacific",
      location: "Dhaka, Bangladesh",
      year: "Graduated: 2023",
      badge: "Bachelor of Science",
    },
    {
      degree: "HSC (Science)",
      institution: "Dhaka College",
      location: "Dhaka, Bangladesh",
      year: "Passing Year: 2017",
      badge: "Higher Secondary",
    },
  ] satisfies EducationItem[],
  languages: [
    { name: "Bengali", level: "Native" },
    { name: "English", level: "Professional Working Proficiency" },
  ],
  references: [
    {
      name: "Dr. Shah Murtaza Rashid Al Masud",
      designation: "Associate Professor & Head, Dept. of CSE",
      institution: "University of Asia Pacific",
      phone: "01405688649",
      email: "murtaza@uap-bd.edu",
    },
    {
      name: "Dr. Aloke Kumar Shaha",
      designation: "Professor, Dept. of CSE",
      institution: "University of Asia Pacific",
      phone: "01711465641",
      email: "aloke@uap-bd.edu",
    },
  ] satisfies ReferenceItem[],
};
