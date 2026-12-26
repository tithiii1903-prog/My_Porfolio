/**
 * ALL editable text and links live here.
 * Anything marked  // EDIT  is a placeholder you may want to replace.
 */
export type Project = {
  title: string;
  stack: string[];
  points: string[];
  live?: string;
  source?: string;
  sticker: "envelope" | "tulip" | "journal" | "quill" | "lamp";
};

export type Certificate = {
  title: string;
  issuer: string;
  kind: string;
  /** link to the certificate (PDF / credential page). Leave empty to show an "add yours" note. */
  file?: string; // EDIT
};

export const content = {
  name: "Tithi Chouhan",
  short: "Tithi",
  title: "Full-Stack Developer",
  location: "Jaipur, India",
  email: "tithiii1903@gmail.com",
  github: "https://github.com/tithiii1903-prog",
  linkedin: "https://www.linkedin.com/in/tithi-chouhan-310955373/",
  resume: "/Tithi_Chouhan_Resume.pdf",
  year: new Date().getFullYear(),

  hero: {
    eyebrow: "Portfolio · 2026",
    headline: ["Code written", "with care."],
    sub: "Full-stack developer building end-to-end web apps with React, Next.js, Node.js and Flask.",
    hint: "Move your cursor — she's watching",
  },

  nav: [
    { id: "hero", label: "Home" },
    { id: "about", label: "About me" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "certificates", label: "Certificates" },
  ],

  about: {
    lead: "Hello, I'm",
    note: "a developer who likes things to feel calm",
    paragraphs: [
      "I'm a full-stack developer based in Jaipur. I build end-to-end web applications with React, Next.js, TypeScript, Node.js, Express and Flask — from REST APIs, JWT authentication and CRUD workflows to MongoDB, MySQL and SQLite — and ship them on Vercel and Render.",
      "Alongside that I'm studying B.S. Data Science & Programming at IIT Madras, which keeps my Python, statistics, DBMS, OOP and machine-learning fundamentals sharp.",
    ],
    facts: [
      ["Based in", "Jaipur, India"],
      ["Studying", "B.S. Data Science · IIT Madras"],
      ["Available", "Immediately · 20–30 hrs/week"],
      ["Working", "Remote or Jaipur in-person"],
    ] as [string, string][],
    stats: [
      { n: 5, suffix: "", label: "full-stack projects" },
      { n: 3, suffix: "", label: "live deployments" },
      { n: 400, suffix: "+", label: "event participants led" },
    ],
  },

  experience: {
    items: [
      {
        kind: "Leadership",
        when: "2025 — 2026",
        title: "Head Organizer & Female Coordinator",
        org: "College Events",
        text: "Led a 5-member team to plan and run events for 400–500 participants — managing ₹19,000–20,000 budgets, logistics, vendor coordination and crowd management.",
      },
      {
        kind: "Education",
        when: "05/2024 — Present",
        title: "B.S. Data Science & Programming",
        org: "IIT Madras",
        text: "Coursework: Statistics, DBMS, OOP, Machine Learning Fundamentals, Data Structures & Algorithms, Python for Data Science.",
      },
      {
        kind: "Education",
        when: "08/2024 — Present",
        title: "B.B.A.",
        org: "S.S. Jain Subodh P.G. (Autonomous) College",
        text: "Studying business alongside engineering — useful for building products people actually want.",
      },
    ],
    openTo: {
      title: "Open to work",
      lines: ["Available immediately", "3–6 month engagements", "20–30 hours / week", "Remote or Jaipur in-person"],
    },
  },

  skills: [
    { name: "Languages", items: ["Python", "JavaScript", "TypeScript", "SQL", "Java (basic)"] },
    { name: "Frontend", items: ["React.js", "Next.js", "Vue.js", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "Vite", "React Router", "Axios", "React Query", "React Hook Form", "Zod"] },
    { name: "Backend", items: ["Node.js", "Express.js", "Flask", "Flask-RESTful", "REST APIs", "JWT auth", "Authorization", "SQLAlchemy", "Celery", "CRUD"] },
    { name: "Databases", items: ["MongoDB", "MongoDB Atlas", "MySQL", "SQLite", "SQL", "NoSQL", "Database design", "Data modeling"] },
    { name: "Data & ML", items: ["Python for Data Science", "Pandas", "NumPy", "Statistics", "ML fundamentals", "DBMS", "OOP", "DSA"] },
    { name: "Tools", items: ["Git", "GitHub", "VS Code", "Jupyter", "Linux", "Chrome DevTools", "npm", "Vercel", "Render"] },
  ],

  projects: [
    {
      title: "LeadFlow CRM",
      stack: ["Next.js", "React", "TypeScript", "Node.js", "Express", "MongoDB Atlas", "Tailwind"],
      points: [
        "Lead-management CRM with secure CRUD over REST APIs, server-side pagination, search, filtering and sorting.",
        "React Query caching, dashboard analytics and validated forms with React Hook Form + Zod.",
        "Frontend on Vercel, backend on Render.",
      ],
      live: "https://lead-management-crm-brown.vercel.app",
      sticker: "envelope",
    },
    {
      title: "Hospital Management System",
      stack: ["Flask", "Flask-RESTful", "SQLAlchemy", "Vue.js", "Celery", "MySQL", "SQLite"],
      points: [
        "Role-based Admin, Doctor and Patient workflows with Flask-Security authentication.",
        "REST APIs for registration, doctor onboarding, appointments and treatment tracking.",
        "Celery jobs for email notifications and CSV report generation.",
      ],
      sticker: "tulip",
    },
    {
      title: "Productr",
      stack: ["React", "Node.js", "Express", "MongoDB", "JWT", "Nodemailer", "Multer", "Vite"],
      points: [
        "MERN product-management app with OTP verification, JWT auth and Nodemailer email delivery.",
        "Product CRUD, multi-image uploads with Multer and publish / unpublish workflows.",
        "Responsive React UI with React Router and Axios.",
      ],
      live: "https://productr-seven.vercel.app",
      sticker: "journal",
    },
    {
      title: "Velvet Clean",
      stack: ["Node.js", "Express", "MongoDB", "React", "Render"],
      points: [
        "Laundry order-management system with order CRUD, dynamic billing and real-time status tracking.",
        "Dashboard analytics for orders, revenue and history in a custom-themed responsive UI.",
        "Deployed on Render with MongoDB.",
      ],
      sticker: "quill",
    },
    {
      title: "Nova",
      stack: ["React", "Next.js", "TypeScript", "Node.js", "MongoDB", "AI workflows"],
      points: [
        "AI-powered productivity platform for project management, task automation and team collaboration.",
        "Responsive product interfaces with workflow features wired to backend services and data models.",
      ],
      live: "https://nova-self-gamma.vercel.app",
      source: "https://github.com/tithiii1903-prog/Nova",
      sticker: "lamp",
    },
  ] as Project[],

  certificates: [
    { kind: "Diploma", title: "Diploma in Programming", issuer: "IIT Madras · Foundation Level" },
    { kind: "Certification", title: "Data Science & Programming", issuer: "IIT Madras" },
    { kind: "Participant", title: "AMD Slingshot Campus Days Ideathon 2026", issuer: "Jaipur" },
  ] as Certificate[],

  footer: {
    line: "Let's write the next chapter together.",
    sub: "Open to internships and freelance work — say hello.",
  },
};
