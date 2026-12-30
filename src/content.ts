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
  sticker: string;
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
    
    headline: ["Code written", "with love ."],
    sub: "Software Developer passionate about building intuitive, visually engaging, and impactful digital experiences. With interests in Frontend, Full-Stack, and AI/ML Engineering.",
    hint: "Move your cursor — she's watching",
    roles: ["Full-Stack Developer", "Frontend Developer", "AI / ML Engineer"],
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
      "I'm a developer who enjoys bringing ideas to life through technology, creativity, and thoughtful problem-solving. My interests span Frontend Development, Full-Stack Engineering, and AI/ML, where I enjoy building everything from interactive web experiences to intelligent, data-driven applications.",
      "I work with technologies like React, JavaScript, TypeScript, Node.js, Express, MongoDB, and Python, with experience building and deploying projects that solve practical problems. I enjoy exploring how different technologies come together to create products that are not only functional but also intuitive and engaging.",
    ],
    facts: [
      ["Based in", "Jaipur, India"],
      ["Studying", "B.S. Data Science · IIT Madras"],
      ["Exploring", "Frontend · Full Stack · AI/ML"],
      ["Currently", "Building, learning & experimenting"],
    ] as [string, string][],
   
  },

  experience: {
    items: [
      {
        kind: "Work Experience",
        when: "Aug 2026 — Dec 2026",
        title: "Frontend Developer",
        org: "Zyoris Technology",
        text: "Building and maintaining the frontend of web applications using React, TypeScript, Node.js, Express and Flask — from REST APIs, JWT authentication and CRUD workflows to MongoDB, MySQL and SQLite ",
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
    { name: "Frontend", items: ["React.js", "Next.js", "Vue.js", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "Vite", "React Router", "React Query", "React Hook Form"] },
    { name: "Backend", items: ["Node.js", "Express.js", "Flask", "Flask-RESTful", "REST APIs", "JWT auth", "Authorization", "SQLAlchemy", "Celery", "CRUD"] },
    { name: "Databases", items: ["MongoDB", "MongoDB Atlas", "MySQL", "SQLite", "SQL", "NoSQL", "Database design", "Data modeling"] },
    { name: "Data & ML", items: ["Python for Data Science", "Pandas", "NumPy", "Statistics", "ML fundamentals", "DBMS", "OOP", "DSA"] },
    { name: "Tools", items: ["Git", "GitHub", "VS Code", "Jupyter", "Linux", "Chrome DevTools", "npm", "Vercel", "Render",] },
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
      source:"https://github.com/tithiii1903-prog/Lead-Management-CRM-",
      sticker: "/assets/stamps/stk-leadflow.webp",
    },
    {
      title: "Hospital Management System",
      stack: ["Flask", "Flask-RESTful", "SQLAlchemy", "Vue.js", "Celery", "MySQL", "SQLite"],
      points: [
        "Role-based Admin, Doctor and Patient workflows with Flask-Security authentication.",
        "REST APIs for registration, doctor onboarding, appointments and treatment tracking.",
        "Celery jobs for email notifications and CSV report generation.",
      ],
      live: "https://frontend-mghy.vercel.app/",
      source:"https://github.com/tithiii1903-prog/Hospital-Management-System",
      sticker: "/assets/stamps/stk-hospital.svg",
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
      source:"https://github.com/tithiii1903-prog/Productr",
      sticker: "/assets/stamps/stk-productr.svg",
    },
    {
      title: "Velvet Clean",
      stack: ["Node.js", "Express", "MongoDB", "React", "Render"],
      points: [
        "Laundry order-management system with order CRUD, dynamic billing and real-time status tracking.",
        "Dashboard analytics for orders, revenue and history in a custom-themed responsive UI.",
        "Deployed on Render with MongoDB.",
      ],
      live:"https://velvet-clean.onrender.com/",
      source:"https://github.com/tithiii1903-prog/Velvet-clean-",
      sticker: "/assets/stamps/stk-velvet.webp",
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
      sticker: "/assets/stamps/stk-nova.webp",
    },
  ] as Project[],

  certificates: [
    { kind: "Diploma", title: "Diploma in Programming", issuer: "IIT Madras", file: "https://drive.google.com/file/d/1ft9wtcyV2H_HEBoR7OAyRvB9CCshtAAR/view?usp=sharing" },
    { kind: "Workshop", title: "Playing with AI", issuer: "IIT Madras", file: "https://drive.google.com/file/d/1bWBkhzcvmOhcNAg53EQgwYiaaOnrS0Nu/view?usp=sharing" },
    { kind: "Volunteer", title: "City Coordinator", issuer: "Boundless Travel Society IITM-BS", file: "https://drive.google.com/file/d/1-vbbnP84TZaP8915Pdmtfz1v9DVUR_4V/view?usp=sharing" },
    { kind: "Bootcamp", title: "Build with AI", issuer: "Google for Developers", file: "https://drive.google.com/file/d/1nrVGNNZbBO3pLbTrJaPduxcc5NgtAPR3/view?usp=sharing" },    
    { kind: "Ideathon", title: "AMD Slingshot Campus Days 2026", issuer: "AMD India", file: "https://drive.google.com/file/d/1gr1H3t8ElJ34YnoXKfObatgG_js3r4SO/view?usp=sharing" },    
    { kind: "Event", title: "Gemini for Bharat", issuer: "Sattva Human", file: "https://drive.google.com/file/d/14iE-SVCHxNlTUPW_idorN5el4Bw9gFMd/view?usp=sharing" },
  ] as Certificate[],

  footer: {
    line: "Let's write the next chapter together.",
    sub: "Open to internships and freelance work — say hello.",
  },
};
