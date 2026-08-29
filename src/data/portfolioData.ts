export interface Project {
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  longDescription: string;
  technologies: string[];
  keyHighlights: string[];
  architecture: string;
  category: string;
  status: string;
  githubUrl: string;
  liveDemoUrl: string;
  themeColor: string;
  previewType: 'warranty' | 'trek' | 'railway';
}

export interface SkillItem {
  name: string;
  category: 'Programming' | 'Web Development' | 'Database' | 'Other';
  description: string;
  iconName: string;
}

export interface WhatIDoItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  technologies: string[];
}

export interface LearningItem {
  id: string;
  title: string;
  focus: string;
  category: string;
}

export interface JourneyMilestone {
  id: string;
  phase: string;
  title: string;
  description: string;
  highlights: string[];
  iconName: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Mohak Patil",
    role: "Computer Science & Engineering Student & Full-Stack Developer",
    shortRole: "CS Student & Full-Stack Developer",
    statusText: "Available for learning, building & opportunities",
    heroIntro: "Building real-world applications, learning modern technologies, and turning ideas into useful software.",
    about: {
      bio: "I am a Computer Science & Engineering student who enjoys learning by building real-world projects. I work with programming, web development, and modern full-stack technologies, and I continuously improve my development and problem-solving skills.",
      learningApproach: "My approach to development centers around writing clean, maintainable code and solving real-world challenges through practical application. Rather than simply learning concepts in isolation, I translate them into functioning software—from resilient offline-first architectures to responsive MERN stack systems.",
      futureGoal: "My goal is to become a strong, versatile software developer capable of architecting scalable systems and contributing to impactful engineering teams.",
    },
    stats: [
      { id: "projects", label: "Projects Built", value: "3+", detail: "Featured Full-Stack Apps" },
      { id: "tech", label: "Technologies Learned", value: "15+", detail: "Languages & Frameworks" },
      { id: "years", label: "Years Learning", value: "2+", detail: "Consistent Growth & Practice" },
      { id: "focus", label: "Current Focus", value: "Full-Stack", detail: "MERN & Systems Architecture" },
    ],
    contactInfo: {
      email: "contact@mohakpatil.dev",
      location: "Maharashtra, India",
      education: "Computer Science & Engineering Diploma",
      responseNotice: "Open to technical conversations, collaborative projects, and engineering opportunities.",
    }
  },

  socials: [
    {
      name: "GitHub",
      url: "#",
      display: "github.com/mohakpatil",
      placeholderNotice: "Configure in src/data/portfolioData.ts",
      icon: "Github"
    },
    {
      name: "LinkedIn",
      url: "#",
      display: "linkedin.com/in/mohak-patil",
      placeholderNotice: "Configure in src/data/portfolioData.ts",
      icon: "Linkedin"
    },
    {
      name: "Instagram",
      url: "#",
      display: "instagram.com/mohakpatil",
      placeholderNotice: "Configure in src/data/portfolioData.ts",
      icon: "Instagram"
    },
    {
      name: "Email",
      url: "mailto:contact@mohakpatil.dev",
      display: "contact@mohakpatil.dev",
      placeholderNotice: "Active mailto trigger",
      icon: "Mail"
    }
  ],

  whatIDo: [
    {
      id: "fullstack",
      title: "Full-Stack Development",
      description: "Building modern applications using React, Node.js, Express, and MongoDB.",
      iconName: "Layers",
      technologies: ["React", "Node.js", "Express.js", "MongoDB", "REST APIs"]
    },
    {
      id: "frontend",
      title: "Frontend Development",
      description: "Creating responsive and interactive interfaces using HTML, CSS, JavaScript, and React.",
      iconName: "Layout",
      technologies: ["HTML5", "Modern CSS", "JavaScript ES6+", "React", "Tailwind CSS"]
    },
    {
      id: "backend",
      title: "Backend Development",
      description: "Developing REST APIs, authentication systems, databases, and server-side functionality.",
      iconName: "Server",
      technologies: ["Node.js", "Express.js", "JWT", "MongoDB", "MySQL"]
    },
    {
      id: "problemsolving",
      title: "Problem Solving",
      description: "Learning Data Structures, programming fundamentals, and software engineering concepts.",
      iconName: "Cpu",
      technologies: ["C", "C++", "Java", "Python", "Data Structures"]
    }
  ] as WhatIDoItem[],

  skills: [
    // Programming
    {
      name: "C",
      category: "Programming",
      description: "Low-level memory management, pointers, and foundational algorithms.",
      iconName: "Terminal"
    },
    {
      name: "C++",
      category: "Programming",
      description: "Object-oriented programming, STL containers, and algorithmic problem solving.",
      iconName: "Code"
    },
    {
      name: "Java",
      category: "Programming",
      description: "OOP architecture, robust class structures, and backend programming fundamentals.",
      iconName: "FileCode"
    },
    {
      name: "Python",
      category: "Programming",
      description: "Scripting, clean syntax, rapid prototyping, and algorithmic problem solving.",
      iconName: "FileCode2"
    },
    {
      name: "JavaScript",
      category: "Programming",
      description: "ES6+, asynchronous event loop, DOM manipulation, and dynamic runtime features.",
      iconName: "Braces"
    },

    // Web Development
    {
      name: "HTML",
      category: "Web Development",
      description: "Semantic web architecture, accessible markup hierarchies, and SEO foundations.",
      iconName: "Globe"
    },
    {
      name: "CSS",
      category: "Web Development",
      description: "Responsive layouts, Flexbox/Grid systems, glassmorphic styling, and UI animations.",
      iconName: "Palette"
    },
    {
      name: "JavaScript",
      category: "Web Development",
      description: "Modern frontend reactivity, fetch APIs, client state management, and UI logic.",
      iconName: "Zap"
    },
    {
      name: "React",
      category: "Web Development",
      description: "Component architecture, reactive hooks (state, effect, memo), and modular UI.",
      iconName: "Atom"
    },
    {
      name: "Node.js",
      category: "Web Development",
      description: "Event-driven asynchronous JavaScript runtime for high-performance server logic.",
      iconName: "Server"
    },
    {
      name: "Express.js",
      category: "Web Development",
      description: "RESTful API design, controller logic, middleware chains, and HTTP routing.",
      iconName: "Workflow"
    },

    // Database
    {
      name: "MongoDB",
      category: "Database",
      description: "NoSQL document modeling, indexing, aggregation pipelines, and Mongoose ORM.",
      iconName: "Database"
    },
    {
      name: "MySQL",
      category: "Database",
      description: "Relational database schema normalization, SQL queries, and ACID compliance.",
      iconName: "Table"
    },

    // Other
    {
      name: "Data Structures",
      category: "Other",
      description: "Arrays, linked lists, stacks, queues, trees, graphs, and algorithmic complexity.",
      iconName: "Binary"
    },
    {
      name: "Git",
      category: "Other",
      description: "Distributed version control, branch management, commit hygiene, and history.",
      iconName: "GitBranch"
    },
    {
      name: "GitHub",
      category: "Other",
      description: "Code collaboration, remote repository hosting, pull requests, and versioning.",
      iconName: "FolderGit2"
    },
    {
      name: "REST APIs",
      category: "Other",
      description: "HTTP verbs, RESTful resource modeling, JSON contracts, and error formatting.",
      iconName: "Network"
    },
    {
      name: "VS Code",
      category: "Other",
      description: "Advanced editor tooling, debugging configurations, linting, and workflow optimization.",
      iconName: "Laptop"
    }
  ] as SkillItem[],

  projects: [
    {
      id: "warranty-vault",
      title: "WarrantyVault",
      subtitle: "MERN Stack Warranty Tracker",
      tagline: "Centralized digital management for product warranties, invoices, and expiration tracking.",
      description: "A modern warranty management application for storing purchased products, tracking warranty periods, monitoring active warranties, and viewing expired warranties.",
      longDescription: "WarrantyVault eliminates lost physical receipts and forgotten warranty expiration dates. It provides a centralized digital vault where users can catalog electronics, appliances, and purchases, visualize remaining protection windows with smart status indicators, and organize records with ease.",
      technologies: ["MongoDB", "Express.js", "React", "Node.js"],
      keyHighlights: [
        "Product catalog with purchase date, category tags, and duration tracking",
        "Automated warranty calculation with status tags: Active, Expiring Soon, and Expired",
        "Fast keyword search and category filters for instant retrieval",
        "Clean MERN REST API architecture with structured error handling"
      ],
      architecture: "Full-Stack MERN (React client + Node/Express REST API + MongoDB Atlas persistence)",
      category: "Full-Stack Web App",
      status: "Featured Project",
      githubUrl: "#",
      liveDemoUrl: "#",
      themeColor: "#14b8a6",
      previewType: "warranty"
    },
    {
      id: "trek-verse",
      title: "TrekVerse",
      subtitle: "Offline-First Trekking & Navigation Platform",
      tagline: "Resilient navigation and trail guides for Maharashtra's forts and Western Ghats.",
      description: "A trekking-focused application designed around offline-first navigation, trekking information, maps, GPS, GPX/GeoJSON data, and Maharashtra trek/fort information.",
      longDescription: "TrekVerse is purpose-built for outdoor enthusiasts and hikers exploring Maharashtra's rich Western Ghats and historic forts. Engineered with an offline-first mindset, it enables trekkers to access vital trail maps, elevation data, water sources, and safety checkpoints even without cellular network connectivity.",
      technologies: ["React", "Node.js", "Express.js", "MongoDB", "Maps", "GPS", "GeoJSON", "GPX"],
      keyHighlights: [
        "Offline-first route caching and local storage for deep wilderness exploration",
        "GPX trail parsing and interactive GeoJSON topographic path mapping",
        "Curated historical guides and difficulty ratings for Maharashtra forts (Raigad, Rajgad, Harishchandragad)",
        "Real-time GPS coordinate pinpointing and checkpoint logging"
      ],
      architecture: "Offline-First Web Platform + Geospatial GPX Parsing + Express REST Services + MongoDB",
      category: "Geospatial & Navigation",
      status: "Featured Project",
      githubUrl: "#",
      liveDemoUrl: "#",
      themeColor: "#06b6d4",
      previewType: "trek"
    },
    {
      id: "rail-track",
      title: "RailTrack",
      subtitle: "Live Railway Tracking System",
      tagline: "Real-time railway corridor visualization, route timetables, and train status.",
      description: "A railway tracking application concept focused on displaying train information, routes, tracking data, and map-based visualization.",
      longDescription: "RailTrack brings clarity to railway transit operations through an interactive geospatial interface. It maps rail corridors, tracks train movement intervals, displays detailed station stop schedules, and provides secure role-based administrative routes for transit operators.",
      technologies: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "Leaflet"],
      keyHighlights: [
        "Interactive Leaflet geospatial map plotting train lines and dynamic station markers",
        "Train timetable search with station sequence and delay calculation metrics",
        "JWT-authenticated administration dashboard for managing transit schedules",
        "Optimized MongoDB data modeling for rapid geospatial corridor queries"
      ],
      architecture: "React + Leaflet Map Engine + Express.js API + JWT Authentication + MongoDB",
      category: "Transit & Geospatial",
      status: "Featured Concept",
      githubUrl: "#",
      liveDemoUrl: "#",
      themeColor: "#3b82f6",
      previewType: "railway"
    }
  ] as Project[],

  currentlyLearning: [
    {
      id: "adv-js",
      title: "Advanced JavaScript",
      focus: "Closures, Prototypes, Event Loop & Async Iterators",
      category: "Language Core"
    },
    {
      id: "react",
      title: "React",
      focus: "Custom Hooks, Performance Optimization & React 19 Patterns",
      category: "Frontend"
    },
    {
      id: "node",
      title: "Node.js",
      focus: "Streams, Event Loop, Server Architecture & Worker Threads",
      category: "Backend"
    },
    {
      id: "mongo",
      title: "MongoDB",
      focus: "Aggregation Pipelines, Compound Indexing & Query Tuning",
      category: "Database"
    },
    {
      id: "rest",
      title: "REST APIs",
      focus: "Idempotency, API Versioning, Status Codes & Resilience",
      category: "API Architecture"
    },
    {
      id: "dsa",
      title: "Data Structures & Algorithms",
      focus: "Trees, Graphs, Recursion, Dynamic Programming & Complexity",
      category: "Computer Science"
    },
    {
      id: "git",
      title: "Git & GitHub",
      focus: "Interactive Rebasing, Team Workflows & Collaboration",
      category: "Dev Tools"
    },
    {
      id: "se",
      title: "Software Engineering",
      focus: "Modular Architecture, Clean Code & SOLID Principles",
      category: "Engineering"
    },
    {
      id: "fullstack",
      title: "Full-Stack Development",
      focus: "End-to-End System Integration & Production Deployment",
      category: "Systems"
    }
  ] as LearningItem[],

  journey: [
    {
      id: "p1",
      phase: "Phase 1 • Foundations",
      title: "Started Programming",
      description: "Began my journey diving into foundational programming with C and C++. Learned computational logic, memory fundamentals, control flow, and core problem-solving techniques.",
      highlights: ["C & C++ Fundamentals", "Pointers & Memory Concepts", "Algorithmic Logic"],
      iconName: "Terminal"
    },
    {
      id: "p2",
      phase: "Phase 2 • Web & Frontend",
      title: "Web Development",
      description: "Expanded into the web ecosystem. Learned HTML, CSS, JavaScript and modern web development to build responsive, interactive interfaces.",
      highlights: ["HTML5 & Responsive CSS", "Modern JavaScript (ES6+)", "DOM & Asynchronous Web APIs"],
      iconName: "Globe"
    },
    {
      id: "p3",
      phase: "Phase 3 • Full-Stack Stack",
      title: "MERN Stack",
      description: "Started building full-stack applications using MongoDB, Express, React and Node.js. Connected frontend state with backend REST APIs and persistent databases.",
      highlights: ["React Component Architecture", "Node & Express REST APIs", "MongoDB Document Modeling"],
      iconName: "Layers"
    },
    {
      id: "p4",
      phase: "Phase 4 • Complex Applications",
      title: "Real-World Projects",
      description: "Started developing larger applications such as WarrantyVault, TrekVerse and RailTrack, exploring offline-first architectures, geospatial mapping, and production workflows.",
      highlights: ["WarrantyVault (MERN Tracker)", "TrekVerse (Offline Maps & GPX)", "RailTrack (Leaflet Railway Maps)"],
      iconName: "Rocket"
    }
  ] as JourneyMilestone[]
};
