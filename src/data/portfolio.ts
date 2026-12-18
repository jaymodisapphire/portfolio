export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface SkillItem {
  name: string;
  tag: string;
}

export type SkillIconKey = "bug" | "headphones" | "code" | "sparkles";

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: SkillIconKey;
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  description: string;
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
        value: "3",
        label: "Roles across support, QA training & web dev",
      },
      {
        value: "3",
        label: "Projects built & showcased",
      },
      {
        value: "2025",
        label: "B.E. Computer Engineering graduate",
      },
    ],
  },
  projects: {
    eyebrow: "02 / selected work",
    title: "Featured Projects",
    subtitle:
      "Applications and builds that shaped how I understand software architecture, data workflows, and user-facing quality.",
    items: [
      {
        id: "hospital-erp",
        number: "01",
        title: "Hospital ERP System",
        description:
          "A hospital management system covering day-to-day hospital operations, patient workflows, and structured records—the project that got me hooked on how software really works end-to-end.",
        image: "/images/projects/hospital-erp.svg",
        imageAlt: "Hospital ERP System dashboard preview",
        techStack: ["ERP", "SQL", "Database", "Web App"],
        liveUrl: "https://github.com/jaymodi993?tab=repositories",
        githubUrl: "https://github.com/jaymodi993",
      },
      {
        id: "hotel-guest-management",
        number: "02",
        title: "Hotel Guest Management",
        description:
          "Built during my internship at Augmetic Infinite LLP with React.js: handles guest check-in and check-out, booking updates, and daily hotel operations in a clean, responsive UI.",
        image: "/images/projects/hotel-management.svg",
        imageAlt: "Hotel Guest Management React interface preview",
        techStack: ["React.js", "JavaScript", "HTML/CSS", "Responsive UI"],
        liveUrl: "https://github.com/jaymodi993?tab=repositories",
        githubUrl: "https://github.com/jaymodi993",
      },
      {
        id: "portfolio-nextjs",
        number: "03",
        title: "Developer & QA Portfolio",
        description:
          "Modern dark-mode portfolio rebuilt with Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion animations, and a Resend Server Action contact pipeline.",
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
      "My core QA & software support strengths paired with practical web, database, and modern TypeScript fundamentals.",
    categories: [
      {
        id: "qa-testing",
        title: "QA & Software Testing",
        description:
          "Structured verification across the testing lifecycle to catch defects before release.",
        icon: "bug",
        skills: [
          { name: "Manual Testing", tag: "core" },
          { name: "Test Case Design", tag: "core" },
          { name: "Bug Reporting", tag: "core" },
          { name: "Regression Testing", tag: "core" },
          { name: "Functional Testing", tag: "core" },
          { name: "Smoke & Sanity Testing", tag: "core" },
          { name: "SDLC / STLC", tag: "core" },
        ],
      },
      {
        id: "support-ops",
        title: "Technical Support & Ops",
        description:
          "Partnering directly with clients and engineers to diagnose root causes quickly.",
        icon: "headphones",
        skills: [
          { name: "Technical Support", tag: "daily" },
          { name: "Issue Reproduction", tag: "daily" },
          { name: "Client Guidance", tag: "daily" },
          { name: "Requirement Analysis", tag: "daily" },
          { name: "Quality Verification", tag: "daily" },
        ],
      },
      {
        id: "web-backend",
        title: "Web, APIs & Database",
        description:
          "Hands-on application development basics that help me debug across stack layers.",
        icon: "code",
        skills: [
          { name: "SQL", tag: "daily" },
          { name: "React.js", tag: "basics" },
          { name: "JavaScript", tag: "basics" },
          { name: "ASP.NET Core", tag: "basics" },
          { name: "REST APIs", tag: "basics" },
          { name: "HTML / CSS", tag: "basics" },
        ],
      },
      {
        id: "modern-stack",
        title: "Modern Stack & Workflow",
        description:
          "Contemporary Node.js tooling and AI-assisted workflows for cleaner documentation.",
        icon: "sparkles",
        skills: [
          { name: "Next.js (App Router)", tag: "modern" },
          { name: "TypeScript", tag: "modern" },
          { name: "Tailwind CSS", tag: "modern" },
          { name: "Node.js", tag: "modern" },
          { name: "AI Documentation Tools", tag: "workflow" },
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
      "I'm open to QA tester, manual tester, software tester, software support, and application support roles. Send me a note and I'll reply promptly.",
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
