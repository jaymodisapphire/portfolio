export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  numericValue: number;
  suffix?: string;
  label: string;
}

export interface WorkflowStepItem {
  id: string;
  step: string;
  title: string;
  summary: string;
  checklist: string[];
}

export interface SkillItem {
  name: string;
  tag: string;
  detail: string;
}

export type SkillIconKey = "bug" | "headphones" | "code" | "sparkles";

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: SkillIconKey;
  skills: SkillItem[];
}

export type ProjectCategory = "All" | "QA & Systems" | "Frontend" | "Full-Stack";

export interface ProjectItem {
  id: string;
  number: string;
  category: Exclude<ProjectCategory, "All">;
  title: string;
  description: string;
  roleSummary: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  techStack: string[];
  /** External live demo or showcase URL. Update when deploying standalone project demos. */
  liveUrl: string;
  /** GitHub repository or profile URL. Update with specific repository paths when public. */
  githubUrl: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  isCurrent?: boolean;
  role: string;
  company: string;
  location: string;
  category: "experience" | "education";
  highlights: string[];
}

export interface ContactLinkItem {
  label: string;
  value: string;
  href: string;
  external?: boolean;
}

export interface PortfolioData {
  meta: {
    siteTitle: string;
    siteDescription: string;
    siteUrl: string;
    keywords: string[];
  };
  brand: {
    first: string;
    last: string;
    handle: string;
  };
  nav: NavItem[];
  personal: {
    greeting: string;
    name: string;
    role: string;
    tagline: string;
    typingRoles: string[];
    location: string;
    availability: string;
    email: string;
    resumeUrl: string;
    avatarSrc: string;
    avatarAlt: string;
  };
  social: {
    github: string;
    linkedin: string;
    email: string;
    netlify: string;
    whatsapp: string;
    instagram: string;
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    stats: StatItem[];
    workflowTitle: string;
    workflowSteps: WorkflowStepItem[];
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: ProjectItem[];
  };
  skills: {
    eyebrow: string;
    title: string;
    subtitle: string;
    categories: SkillCategory[];
  };
  experience: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: ExperienceItem[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    subjectPresets: string[];
    directLinks: ContactLinkItem[];
  };
  footer: {
    copyrightName: string;
    locationNote: string;
  };
}

export const portfolioData: PortfolioData = {
  meta: {
    siteTitle: "Jay Modi — QA Tester & Software Support Engineer",
    siteDescription:
      "Portfolio of Jay Modi, a QA Tester and Software Support Engineer from Gujarat, India. Specializing in manual testing, issue reproduction, technical support, SQL, React.js, and Next.js.",
    siteUrl: "https://jaymodi-portfolio.netlify.app",
    keywords: [
      "Jay Modi",
      "QA Tester",
      "Software Support Engineer",
      "Manual Testing",
      "Bug Reporting",
      "Gujarat",
      "Ahmedabad",
      "Next.js Portfolio",
      "React.js",
    ],
  },
  brand: {
    first: "jay",
    last: "modi",
    handle: "~/jay — zsh",
  },
  nav: [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],
  personal: {
    greeting: "// hi, my name is",
    name: "Jay Modi",
    role: "QA Tester & Software Support Engineer",
    tagline:
      "I help teams ship reliable software by uncovering edge-case bugs early, reproducing client issues clearly, and bridging user feedback with engineering.",
    typingRoles: [
      "find bugs before users do",
      "write clear test cases",
      "troubleshoot client issues",
      "build responsive web apps",
    ],
    location: "Gujarat, India",
    availability: "Open to QA & Support Roles",
    email: "jaymodi993@gmail.com",
    resumeUrl: "/resume.pdf",
    avatarSrc: "/images/jay-modi.jpg",
    avatarAlt: "Portrait of Jay Modi, QA Tester and Software Support Engineer",
  },
  social: {
    github: "https://github.com/jaymodi993",
    linkedin: "https://www.linkedin.com/in/jaymodi-60965519a",
    email: "mailto:jaymodi993@gmail.com",
    netlify: "https://jaymodi-portfolio.netlify.app/",
    whatsapp: "https://wa.me/918490093530",
    instagram: "https://www.instagram.com/jaymodi993/",
  },
  about: {
    eyebrow: "01 / who am i",
    title: "About Me",
    paragraphs: [
      "I'm a QA tester and software support engineer who enjoys understanding real user problems, analysing software issues, and helping teams improve overall product quality.",
      "At Sapphire Software Solutions I provide clients with technical guidance, translate their requirements into clear tasks for the team, reproduce reported issues, and help verify fixes through to release. Before that I trained in manual testing at QSpiders and built a hotel management frontend as a React.js intern.",
      "I also have hands-on basics in web development with ASP.NET Core, React.js, SQL, and REST APIs, and I use AI tools to accelerate learning and improve technical documentation. Testing and support remain my core focus.",
    ],
    stats: [
      {
        numericValue: 3,
        label: "Roles across support, QA training & web dev",
      },
      {
        numericValue: 3,
        label: "Projects built & showcased",
      },
      {
        numericValue: 2025,
        label: "B.E. Computer Engineering graduate",
      },
    ],
    workflowTitle: "How I Approach Quality & Support",
    workflowSteps: [
      {
        id: "reproduce",
        step: "01",
        title: "Understand & Reproduce",
        summary:
          "Listen closely to client feedback, isolate environment conditions, and reproduce issues reliably with exact steps.",
        checklist: [
          "Gather user steps, expected vs. actual behavior",
          "Validate inputs, database state, and API responses",
          "Confirm repeatability before escalating",
        ],
      },
      {
        id: "document",
        step: "02",
        title: "Translate & Document",
        summary:
          "Turn ambiguous client requests or defect symptoms into structured tickets and test cases engineers can act on immediately.",
        checklist: [
          "Write clear reproduction steps & severity notes",
          "Map client requirements into actionable engineering tasks",
          "Maintain crisp test scenarios covering edge cases",
        ],
      },
      {
        id: "verify",
        step: "03",
        title: "Verify & Protect",
        summary:
          "Execute targeted functional, smoke, and regression checks so fixes stay solid and no new issues slip into release.",
        checklist: [
          "Run smoke & sanity checks on updated builds",
          "Verify edge cases alongside regression paths",
          "Confirm resolution cleanly with stakeholders",
        ],
      },
    ],
  },
  projects: {
    eyebrow: "02 / selected work",
    title: "Featured Projects",
    subtitle:
      "Applications and builds that shaped how I understand software architecture, data workflows, and user-facing quality. Select any card to inspect details.",
    items: [
      {
        id: "hospital-erp",
        number: "01",
        category: "QA & Systems",
        title: "Hospital ERP System",
        description:
          "A hospital management system covering day-to-day hospital operations, patient workflows, and structured records—the project that got me hooked on how software really works end-to-end.",
        roleSummary: "Database & End-to-End ERP Workflow Design",
        highlights: [
          "Designed core day-to-day hospital operational flows across patient records and management modules.",
          "Worked closely with relational database schemas to keep data consistent across operations.",
          "Sparked deep interest in tracing how UI actions map to backend records and edge-case validation.",
        ],
        image: "/images/projects/hospital-erp.svg",
        imageAlt: "Hospital ERP System dashboard preview",
        techStack: ["ERP", "SQL", "Database", "Web App"],
        liveUrl: "https://github.com/jaymodi993?tab=repositories",
        githubUrl: "https://github.com/jaymodi993",
      },
      {
        id: "hotel-guest-management",
        number: "02",
        category: "Frontend",
        title: "Hotel Guest Management",
        description:
          "Built during my internship at Augmetic Infinite LLP with React.js: handles guest check-in and check-out, booking updates, and daily hotel operations in a clean, responsive UI.",
        roleSummary: "Web Developer Intern · Augmetic Infinite LLP",
        highlights: [
          "Built interactive React.js views for guest check-in, check-out, and booking modifications.",
          "Structured responsive layouts across desktop and mobile screen sizes with clean HTML/CSS.",
          "Tested form transitions and booking state updates manually to ensure smooth staff workflows.",
        ],
        image: "/images/projects/hotel-management.svg",
        imageAlt: "Hotel Guest Management React interface preview",
        techStack: ["React.js", "JavaScript", "HTML/CSS", "Responsive UI"],
        liveUrl: "https://github.com/jaymodi993?tab=repositories",
        githubUrl: "https://github.com/jaymodi993",
      },
      {
        id: "portfolio-nextjs",
        number: "03",
        category: "Full-Stack",
        title: "Developer & QA Portfolio",
        description:
          "Modern dark-mode portfolio rebuilt with Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion animations, interactive terminal, and a Resend Server Action contact pipeline.",
        roleSummary: "Next.js App Router · TypeScript · Server Actions",
        highlights: [
          "Engineered modular TypeScript components driven by a single centralized data model.",
          "Added interactive terminal commands, spotlight cards, filterable sections, and project inspection modal.",
          "Integrated a validated Resend Server Action with toast notifications and responsive dark-mode UX.",
        ],
        image: "/images/projects/portfolio-v2.svg",
        imageAlt: "Jay Modi Next.js portfolio preview",
        techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Resend"],
        liveUrl: "https://jaymodi-portfolio.netlify.app/",
        githubUrl: "https://github.com/jaymodi993",
      },
    ],
  },
  skills: {
    eyebrow: "03 / toolkit",
    title: "Skills & Technologies",
    subtitle:
      "Click any skill pill to inspect how I apply it across testing, client support, and software troubleshooting.",
    categories: [
      {
        id: "qa-testing",
        title: "QA & Software Testing",
        description:
          "Structured verification across the testing lifecycle to catch defects before release.",
        icon: "bug",
        skills: [
          {
            name: "Manual Testing",
            tag: "core",
            detail:
              "Exploratory and scripted testing to uncover functional, UI, and usability defects from an end-user perspective.",
          },
          {
            name: "Test Case Design",
            tag: "core",
            detail:
              "Writing clear, traceable positive, negative, and boundary test cases aligned with user requirements.",
          },
          {
            name: "Bug Reporting",
            tag: "core",
            detail:
              "Authoring concise defect tickets with environment details, reproduction steps, and expected vs. actual outcomes.",
          },
          {
            name: "Regression Testing",
            tag: "core",
            detail:
              "Re-verifying existing critical workflows after fixes or enhancements so nothing breaks unexpectedly.",
          },
          {
            name: "Functional Testing",
            tag: "core",
            detail:
              "Validating business logic, forms, permissions, and integrations against functional specifications.",
          },
          {
            name: "Smoke & Sanity Testing",
            tag: "core",
            detail:
              "Running fast build-stability checks before deeper testing and validating targeted fixes quickly.",
          },
          {
            name: "SDLC / STLC",
            tag: "core",
            detail:
              "Applying structured software and testing lifecycle phases from requirement review through sign-off.",
          },
        ],
      },
      {
        id: "support-ops",
        title: "Technical Support & Ops",
        description:
          "Partnering directly with clients and engineers to diagnose root causes quickly.",
        icon: "headphones",
        skills: [
          {
            name: "Technical Support",
            tag: "daily",
            detail:
              "Assisting clients directly with troubleshooting, onboarding clarity, and timely issue resolution.",
          },
          {
            name: "Issue Reproduction",
            tag: "daily",
            detail:
              "Recreating reported client bugs reliably so engineering teams can diagnose and fix root causes faster.",
          },
          {
            name: "Client Guidance",
            tag: "daily",
            detail:
              "Explaining product behavior clearly to non-technical stakeholders and guiding smooth daily usage.",
          },
          {
            name: "Requirement Analysis",
            tag: "daily",
            detail:
              "Translating client requests and pain points into crisp, unambiguous tasks for developers.",
          },
          {
            name: "Quality Verification",
            tag: "daily",
            detail:
              "Double-checking resolved client tickets in realistic scenarios before confirming completion.",
          },
        ],
      },
      {
        id: "web-backend",
        title: "Web, APIs & Database",
        description:
          "Hands-on application development basics that help me debug across stack layers.",
        icon: "code",
        skills: [
          {
            name: "SQL",
            tag: "daily",
            detail:
              "Querying relational tables to verify backend state, investigate data anomalies, and support issue triage.",
          },
          {
            name: "React.js",
            tag: "basics",
            detail:
              "Built interactive guest management workflows during internship; helps me inspect component state bugs.",
          },
          {
            name: "JavaScript",
            tag: "basics",
            detail:
              "Understanding browser events, async requests, and client-side behavior while debugging web apps.",
          },
          {
            name: "ASP.NET Core",
            tag: "basics",
            detail:
              "Hands-on foundation in backend controllers, routing, and server-side application structure.",
          },
          {
            name: "REST APIs",
            tag: "basics",
            detail:
              "Inspecting request/response payloads, status codes, and endpoint contracts during troubleshooting.",
          },
          {
            name: "HTML / CSS",
            tag: "basics",
            detail:
              "Spotting layout regressions, responsive breakpoints, and semantic markup issues cleanly.",
          },
        ],
      },
      {
        id: "modern-stack",
        title: "Modern Stack & Workflow",
        description:
          "Contemporary Node.js tooling and AI-assisted workflows for cleaner documentation.",
        icon: "sparkles",
        skills: [
          {
            name: "Next.js (App Router)",
            tag: "modern",
            detail:
              "Powers this portfolio with Server Actions, metadata SEO, and optimized static/dynamic rendering.",
          },
          {
            name: "TypeScript",
            tag: "modern",
            detail:
              "Strict static typing for predictable data contracts and fewer runtime surprises.",
          },
          {
            name: "Tailwind CSS",
            tag: "modern",
            detail:
              "Rapid, consistent responsive design systems with clean dark-mode tokens.",
          },
          {
            name: "Node.js",
            tag: "modern",
            detail:
              "Modern JavaScript runtime powering build tooling, scripts, and Next.js server execution.",
          },
          {
            name: "AI Documentation Tools",
            tag: "workflow",
            detail:
              "Using AI responsibly to refine documentation clarity, organize test ideas, and accelerate learning.",
          },
        ],
      },
    ],
  },
  experience: {
    eyebrow: "04 / path so far",
    title: "Experience & Education",
    subtitle:
      "Hands-on roles in software support, QA training, frontend internship work, and Computer Engineering.",
    items: [
      {
        id: "sapphire",
        period: "Jul 2025 — Present",
        isCurrent: true,
        role: "Software Support Engineer",
        company: "Sapphire Software Solutions",
        location: "Ahmedabad",
        category: "experience",
        highlights: [
          "Provide technical guidance to clients and translate business requirements into clear, actionable tasks for engineering teams.",
          "Analyze reported software issues, isolate root causes, and reproduce bugs with clear step-by-step documentation.",
          "Perform quality verification on resolved issues prior to delivery to ensure fixes hold up in real user scenarios.",
        ],
      },
      {
        id: "qspiders",
        period: "Jan 2025 — Jun 2025",
        role: "Quality Assurance Tester (Training)",
        company: "QSpiders",
        location: "Ahmedabad",
        category: "experience",
        highlights: [
          "Completed intensive manual testing training covering end-to-end SDLC and STLC methodologies.",
          "Authored structured test cases, boundary scenarios, and detailed defect reports for web applications.",
          "Practiced functional, regression, smoke, and sanity testing cycles to validate release readiness.",
        ],
      },
      {
        id: "augmetic",
        period: "Jun 2024 — Jul 2024",
        role: "Web Developer Intern",
        company: "Augmetic Infinite LLP",
        location: "Gujarat",
        category: "experience",
        highlights: [
          "Built the frontend of the Hotel Guest Management System using React.js, JavaScript, and HTML/CSS.",
          "Implemented responsive screens for guest check-in, check-out, booking updates, and day-to-day hotel operations.",
        ],
      },
      {
        id: "be-ce",
        period: "2022 — 2025",
        role: "B.E. in Computer Engineering",
        company: "Smt. S. R. Patel Engineering College",
        location: "Unjha",
        category: "education",
        highlights: [
          "Built foundational engineering skills across databases, web technologies, and software engineering principles.",
          "Developed the Hospital ERP System project, sparking a long-term focus on software quality and real-world workflows.",
        ],
      },
      {
        id: "diploma-ce",
        period: "2019 — 2022",
        role: "Diploma in Computer Engineering",
        company: "Tolani F. G. Polytechnic",
        location: "Adipur",
        category: "education",
        highlights: [
          "Completed core computer science fundamentals, programming basics, and relational database coursework.",
        ],
      },
    ],
  },
  contact: {
    eyebrow: "05 / say hello",
    title: "Let's Work Together",
    subtitle:
      "I'm open to QA tester, manual tester, software tester, software support, and application support roles. Pick a topic or send me a note directly.",
    subjectPresets: [
      "QA Tester Opportunity",
      "Software Support Role",
      "Project Collaboration",
      "Quick Hello",
    ],
    directLinks: [
      {
        label: "Email",
        value: "jaymodi993@gmail.com",
        href: "mailto:jaymodi993@gmail.com",
      },
      {
        label: "LinkedIn",
        value: "in/jaymodi-60965519a",
        href: "https://www.linkedin.com/in/jaymodi-60965519a",
        external: true,
      },
      {
        label: "GitHub",
        value: "github.com/jaymodi993",
        href: "https://github.com/jaymodi993",
        external: true,
      },
      {
        label: "WhatsApp",
        value: "+91 84900 93530",
        href: "https://wa.me/918490093530",
        external: true,
      },
    ],
  },
  footer: {
    copyrightName: "Jay Modi",
    locationNote: "Designed & built with care in Gujarat, India",
  },
};
