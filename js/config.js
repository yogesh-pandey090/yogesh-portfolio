/**
 * Central Portfolio Configuration & Knowledge Base
 * Single Source of Truth for Yogesh Raj
 */

export const PORTFOLIO_DATA = {
  personal: {
    name: "Yogesh Raj",
    legalName: "Yogesh Pandey",
    role: "Software Engineer",
    subRoles: [
      "Software Engineer",
      "AI & ML Developer",
      "Java + DSA Problem Solver",
      "Full Stack Web Developer"
    ],
    tagline: "Building software, exploring AI, and solving problems with Java & modern web architecture.",
    bio: "Computer Science undergraduate specializing in Artificial Intelligence & Machine Learning at Parul University. Focused on high-performance Java Data Structures & Algorithms, machine learning applications, and scalable full-stack web platforms.",
    location: "Vadodara, Gujarat, India",
    email: "yp673179@gmail.com",
    phone: "+91 8521546259",
    resumePdf: "new_resume.pdf",
    avatar: "yogeshh.jpeg",
    openToWork: true,
    status: "Open to Software Engineering & SDE Intern Opportunities"
  },

  socials: {
    github: "https://github.com/yogesh-pandey090",
    linkedin: "https://www.linkedin.com/in/yogesh090/",
    leetcode: "https://leetcode.com/u/Yogesh_090/",
    hackerrank: "https://www.hackerrank.com/profile/yp673179",
    gfg: "https://www.geeksforgeeks.org/user/yp673179/"
  },

  education: [
    {
      institution: "Parul University",
      degree: "B.Tech Computer Science Engineering (AI & ML)",
      period: "2024 – 2028",
      semester: "5th Semester",
      cgpa: "6.62",
      description: "Undergraduate coursework focusing on Artificial Intelligence, Machine Learning, Data Structures, OOP, Database Systems, and Cloud Computing.",
      location: "Vadodara, Gujarat, India"
    },
    {
      institution: "Higher Secondary Education (Class XII)",
      degree: "Senior Secondary (Science & Mathematics)",
      period: "2024",
      score: "64.4%",
      description: "Rigorous science and mathematics curriculum establishing computational and logical reasoning foundations."
    },
    {
      institution: "Secondary Education (Class X)",
      degree: "Secondary School Certificate",
      period: "2022",
      score: "65.8%",
      description: "Foundational academics fostering early interest in software engineering and technology."
    }
  ],

  currently: {
    learning: "Advanced DSA (Trees, Graphs, DP) & Distributed Backend Architecture",
    building: "AI-Powered Resume Analysis & Full-Stack Productivity Tools",
    solving: "Daily LeetCode Data Structures in Java",
    exploring: "Software Engineer & SDE Internship Opportunities (2026–2028)"
  },

  skills: {
    languages: [
      { name: "Java", focus: "Primary DSA & OOP Language", level: "Advanced Core" },
      { name: "Python", focus: "AI/ML, Data & Automation", level: "Proficient" },
      { name: "JavaScript", focus: "Modern ES6+ & DOM", level: "Proficient" },
      { name: "C", focus: "Low-level Systems & Pointers", level: "Academic Core" },
      { name: "SQL", focus: "Relational Queries & Schema", level: "Proficient" }
    ],
    aiMl: [
      { name: "Python ML", focus: "Model Pipelines & Inference" },
      { name: "NumPy & Pandas", focus: "Data Processing & Vectorization" },
      { name: "Scikit-Learn", focus: "Supervised & Unsupervised Learning" },
      { name: "ATS Matching", focus: "NLP Keyword Extraction & Resume Scoring" }
    ],
    webTech: [
      { name: "HTML5 & CSS3", focus: "Semantic Web, Flexbox/Grid, Responsive" },
      { name: "Flask", focus: "Python Lightweight RESTful APIs" },
      { name: "JavaScript / DOM", focus: "Interactive Client State & Event Flow" },
      { name: "REST APIs", focus: "JSON Endpoints & Client-Server Integration" }
    ],
    toolsAndDatabase: [
      { name: "MySQL", focus: "Relational DB Architecture" },
      { name: "Git & GitHub", focus: "Version Control, Branching & Collab" },
      { name: "VS Code", focus: "Primary Development Environment" },
      { name: "Postman", focus: "API Testing & Debugging" }
    ],
    coreEngineering: [
      { name: "Data Structures & Algorithms", focus: "Linked Lists, Stacks, Queues, Trees, Binary Search" },
      { name: "OOP Principles", focus: "Encapsulation, Polymorphism, Inheritance, Abstraction" },
      { name: "DBMS Concepts", focus: "ACID, Normalization, Indexing" },
      { name: "Problem Solving", focus: "Algorithmic Complexity & Edge Cases" }
    ]
  },

  projects: [
    {
      id: "ai-resume-analyzer",
      title: "AI Resume Analyzer",
      category: "AI / Machine Learning & Web",
      featured: true,
      summary: "AI-driven resume parsing and job suitability engine that computes ATS compatibility scores, extracts skill vectors, and delivers personalized career optimization insights.",
      problem: "Job seekers struggle to understand why their resumes fail automated Applicant Tracking Systems (ATS) screenings without actionable feedback.",
      solution: "Developed an intelligent analyzer combining Python NLP techniques with ML classification to parse uploaded resumes against target job roles, calculating keyword density and ATS fit.",
      features: [
        "Automated ATS compatibility scoring algorithm",
        "Keyword extraction and skill gap detection",
        "Personalized improvement feedback and job role matching",
        "Clean, responsive dashboard for file upload and visual reports"
      ],
      techStack: ["Python", "Machine Learning", "NLP", "HTML5", "CSS3", "Flask"],
      github: "https://github.com/yogesh-pandey090/ai-resume-analyzer",
      demo: "https://github.com/yogesh-pandey090/ai-resume-analyzer",
      challenges: "Handling variable PDF formats and accurately extracting unstructured skill tokens without false positives.",
      learnings: "Strengthened document tokenization pipelines and learned to balance keyword matching heuristics with machine learning recommendations."
    },
    {
      id: "student-productivity-manager",
      title: "Student Productivity Manager",
      category: "Full Stack Web Application",
      featured: true,
      summary: "Comprehensive academic productivity platform designed for engineering students to track schedules, assignments, task milestones, and study performance with persistent storage.",
      problem: "Engineering students juggle coursework, coding practice, and deadlines across disconnected apps without unified telemetry.",
      solution: "Built a centralized web portal with relational database integration, task prioritization matrices, and API-driven status metrics.",
      features: [
        "Structured task scheduling with priority flags",
        "Academic deadline tracking and milestone reminders",
        "Relational MySQL persistence with user data isolation",
        "Responsive, low-latency UI for daily productivity logging"
      ],
      techStack: ["Python", "Flask", "MySQL", "REST APIs", "HTML5", "CSS3"],
      github: "https://github.com/yogesh-pandey090/student-productivity-manager",
      demo: "https://github.com/yogesh-pandey090/student-productivity-manager",
      challenges: "Designing normalized database tables for dynamic task recurrence and user session handling.",
      learnings: "Deepened relational schema design, SQL querying optimizations, and backend MVC pattern implementation."
    },
    {
      id: "weather-now",
      title: "WeatherNow Forecast Hub",
      category: "Web & API Integration",
      featured: false,
      summary: "Real-time global weather forecasting platform powered by Flask and external atmospheric APIs, delivering instant meteorological telemetry and dynamic visual UI.",
      problem: "Quickly visualizing atmospheric metrics across worldwide cities with zero layout lag.",
      solution: "Engineered an asynchronous API consumer with clean card layouts, caching weather state and responsive temperature conversions.",
      features: [
        "Live city search with automatic coordinate resolution",
        "Real-time humidity, wind speed, pressure, and UV index",
        "Clean responsive card layouts with dynamic weather condition icons"
      ],
      techStack: ["Python", "Flask", "Weather REST API", "JavaScript", "CSS3"],
      github: "https://github.com/yogesh-pandey090/weather-project",
      demo: "https://github.com/yogesh-pandey090/weather-project"
    },
    {
      id: "the-cozy-corner",
      title: "The Cozy Corner",
      category: "Frontend & UI/UX Design",
      featured: false,
      summary: "Modern, high-conversion coffee lounge web application featuring responsive aesthetic design, interactive menu browsing, and micro-interactions.",
      features: [
        "Editorial visual design with smooth scroll navigation",
        "Interactive beverage and culinary menu selector",
        "Fully responsive layout optimized across mobile, tablet, and desktop"
      ],
      techStack: ["HTML5", "CSS3", "JavaScript", "UI/UX Design"],
      github: "https://github.com/yogesh-pandey090/The-Cozy-Corner",
      demo: "https://github.com/yogesh-pandey090/The-Cozy-Corner"
    },
    {
      id: "keyboard-counter-game",
      title: "Keyboard Controlled Counter Game",
      category: "Interactive JavaScript Tool",
      featured: false,
      summary: "Interactive event-driven DOM game showcasing keyboard event listeners, reactive state updates, and animation loops.",
      techStack: ["JavaScript", "HTML5", "CSS3", "DOM API"],
      github: "https://github.com/yogesh-pandey090/Keyboard-Controlled-counter-game",
      demo: "https://github.com/yogesh-pandey090/Keyboard-Controlled-counter-game"
    },
    {
      id: "interactive-text-manipulator",
      title: "Interactive Text Manipulator",
      category: "Frontend Utility Tool",
      featured: false,
      summary: "Real-time client-side text processing utility providing character counting, case transformation, regex replacement, and format cleansing.",
      techStack: ["JavaScript", "HTML5", "CSS3"],
      github: "https://github.com/yogesh-pandey090/Interactive-Text-Manipulator",
      demo: "https://github.com/yogesh-pandey090/Interactive-Text-Manipulator"
    }
  ],

  achievements: [
    {
      title: "Vadodara Hackathon 6.0",
      issuer: "Parul Innovation & Entrepreneurship Research Centre",
      type: "Hackathon Participation & Engineering Sprint",
      description: "Collaborated in an intensive competitive hackathon solving real-world challenge statements under strict time constraints, demonstrating rapid prototyping and team coordination.",
      badge: "Hackathon Competitor"
    },
    {
      title: "Deloitte Data Analytics Job Simulation",
      issuer: "Forage (Virtual Experience Program)",
      type: "Industry Simulation Certification",
      description: "Completed practical simulation tasks analyzing enterprise data sets, deriving analytical business insights, and visualizing key performance indicators.",
      badge: "Verified Simulation"
    },
    {
      title: "Java DSA Problem Solving Track",
      issuer: "LeetCode & HackerRank",
      type: "Algorithmic Consistency",
      description: "Solved 85+ algorithmic challenges with primary focus on Java (84 problems), mastering Linear and Non-Linear Data Structures.",
      badge: "Active SDE Track"
    }
  ],

  certifications: [
    {
      name: "Deloitte Data Analytics Job Simulation",
      organization: "Forage",
      credentialUrl: "#",
      skillsGained: ["Data Analytics", "Analytical Reasoning", "Data Visualization"]
    },
    {
      name: "Vadodara Hackathon 6.0 Certificate of Participation",
      organization: "Parul University",
      credentialUrl: "#",
      skillsGained: ["Team Collaboration", "Rapid Prototyping", "Full-Stack Development"]
    }
  ]
};
