// Edit this file to update the CV. index.html + js/script.js render it.
const cvData = {
  "personal": {
    "name": "Sina Fathi",
    "title": "Backend Engineer · DevOps · AI-Augmented Development",
    "roles": ["Backend Developer", "DevOps Engineer", "AI-Augmented Engineer"],
    "birthday": "2002-12-21",
    "city": "Tehran, Iran",
    "experienceYears": "5+",
    "website": "https://sinafathi.ir",
    "github": "https://github.com/sharrpas",
    "email": "sinaf381@gmail.com",
    "phone": "+98 999 919 4404",
    "telegram": "sina_sharrpas",
    "profileImage": "images/main-day.jpg",
    "profileImageDark": "images/main-night.jpg",
    "intro": "Backend & DevOps engineer with 5+ years building scalable web applications with Laravel, Laravel + Go and Laravel + Rust. I pair solid engineering fundamentals with modern AI-powered workflows to ship faster, cleaner and more reliable software.",
    "about": "I build robust, efficient and secure backend systems for startups and enterprises across many industries. My core is PHP and Laravel — MVC, ORM, queues, caching and REST APIs — and I extend Laravel with Go and Rust for high-performance workloads. On the infrastructure side I run Docker, Nginx, Redis and Linux servers with CI/CD pipelines. I use AI tools like Claude Code, Cursor and GitHub Copilot every day for code generation, debugging, refactoring and architecture work — always reviewed with an engineer's eye for quality, tests and maintainability. I care about performance, clean code, and staying current with the industry."
  },

  "aiCapabilities": [
    { "title": "AI-Powered Coding & Code Generation", "icon": "fa-wand-magic-sparkles", "text": "Generate features, tests and boilerplate with LLMs, then review and harden them for production." },
    { "title": "AI-Assisted Debugging, Refactoring & Optimization", "icon": "fa-bug-slash", "text": "Trace bugs, refactor legacy code and tune performance faster with AI pair-programming." },
    { "title": "AI-Driven Architecture & Problem Solving", "icon": "fa-diagram-project", "text": "Explore design trade-offs and system architecture with LLMs before committing to an approach." },
    { "title": "LLM-Based Development Workflows", "icon": "fa-gears", "text": "Agentic coding loops, AI code review and automation built into the daily dev cycle." },
    { "title": "Prompt Engineering", "icon": "fa-terminal", "text": "Structured prompts, context design and project instructions that get reliable, repeatable output." },
    { "title": "Vibe Coding & Rapid Prototyping", "icon": "fa-bolt", "text": "Turn an idea into a working prototype in hours, then iterate it into a maintainable product." }
  ],
  "aiTools": ["Claude Code", "Cursor", "GitHub Copilot", "ChatGPT"],

  "skillGroups": [
    { "name": "Languages & Frameworks", "icon": "fa-code", "items": ["PHP", "Laravel", "Laravel + Go", "Laravel + Rust", "Livewire", "REST API"] },
    { "name": "Databases & Cache", "icon": "fa-database", "items": ["MySQL", "PostgreSQL", "Redis"] },
    { "name": "DevOps & Infrastructure", "icon": "fa-server", "items": ["Docker", "Nginx", "Linux", "CI/CD", "Git"] },
    { "name": "Frontend", "icon": "fa-palette", "items": ["Tailwind CSS", "Blade", "HTML", "CSS", "JavaScript"] },
    { "name": "Practices", "icon": "fa-compass-drafting", "items": ["System Architecture", "MVC", "OOP", "SOLID", "TDD", "ORM"] }
  ],

  "workExperience": [
    {
      "company": "Char-Choob",
      "logo": "images/charchoob.png",
      "position": "Back-End Developer / DevOps Engineer",
      "period": "2025 - Present",
      "description": "A multifaceted platform in marketing, technology, education and media, providing integrated solutions for business growth.",
      "responsibilities": [
        "Backend development of the Char-Choob automation platform",
        "Built the Char-Choob server infrastructure"
      ],
      "technologies": ["Laravel", "Crawler", "MySQL", "DevOps", "Redis", "Docker"],
      "link": "https://char-choob.com/"
    },
    {
      "company": "GomJoo",
      "logo": "images/gomjoo.png",
      "position": "CTO",
      "period": "2025 - 2026",
      "description": "A startup reuniting people with their lost belongings — report lost items and find items discovered by others. \"Nothing remains ownerless.\"",
      "responsibilities": [
        "Led the technical strategy and development of the GomJoo application",
        "Architected a scalable, robust backend infrastructure for a growing user base",
        "Owned the full product lifecycle from conception and design to deployment and maintenance"
      ],
      "technologies": ["CI/CD", "System Architecture", "Laravel", "MySQL", "Redis", "Docker", "Git", "Nginx"],
      "link": "https://gomjoo.ir/"
    },
    {
      "company": "OVERLORD",
      "logo": "images/ovld.jpg",
      "position": "Back-End Developer",
      "period": "2024 - 2025",
      "description": "IT and security solutions, software development, startup acceleration and management.",
      "responsibilities": [
        "Backend development of Wininmin, an exchange startup",
        "Development of Urplaza for a Canadian municipality (urplaza.ca)"
      ],
      "technologies": ["Laravel", "PostgreSQL", "MySQL", "Redis", "MVC"],
      "link": "https://overlord.team/"
    },
    {
      "company": "Sahda",
      "logo": "images/sahda.png",
      "position": "Back-End Developer",
      "period": "2024",
      "description": "A healthcare platform building an intelligent treatment process and bridging communication between patients and doctors.",
      "responsibilities": [
        "Developed the patient-side backend",
        "Configured and migrated part of the database structure"
      ],
      "technologies": ["Laravel", "PostgreSQL", "MySQL", "Redis", "MVC"],
      "link": "https://sahda.ir/"
    },
    {
      "company": "Kubak",
      "logo": "images/kubak.png",
      "position": "Back-End Developer",
      "period": "2022 - 2023",
      "description": "A software infrastructure company with web, mobile and enterprise products.",
      "responsibilities": [
        "Developed the transportation system",
        "Developed an area-based points system for service staff"
      ],
      "technologies": ["Laravel", "Redis", "MySQL", "Docker", "Nginx", "MVC", "TDD"],
      "link": "https://www.kubak.co/"
    },
    {
      "company": "Adib",
      "logo": "images/adib.png",
      "position": "Back-End Developer",
      "period": "2021 - 2022",
      "description": "An IT company (since 2001) covering web design, SEO, mobile apps and network services.",
      "responsibilities": [
        "Developed the company's ongoing projects within the technical team",
        "Improved SEO of the company's main Laravel Blade website"
      ],
      "technologies": ["Laravel", "MySQL", "MVC", "Blade", "HTML", "CSS"],
      "link": "https://adib-it.com/"
    }
  ],

  "education": [
    {
      "institution": "University of Kurdistan",
      "logo": "images/university.svg",
      "degree": "Computer Software Engineering",
      "period": "2021 - 2025"
    }
  ],

  "projects": [
    {
      "name": "Char-Choob",
      "image": "images/charchoob.png",
      "description": "Marketing, technology, education and media platform — backend automation and the full server infrastructure.",
      "technologies": ["Laravel", "Crawler", "Redis", "Docker"],
      "links": [
        { "text": "Website", "url": "https://char-choob.com/" }
      ]
    },
    {
      "name": "PMAgate",
      "icon": "fa-shield-halved",
      "description": "One-command MySQL + phpMyAdmin + Nginx installer for Ubuntu with token-based access that expires after 1 hour, auto-generated passwords and automatic rollback.",
      "technologies": ["Bash", "MySQL", "phpMyAdmin", "Nginx", "Security"],
      "links": [
        { "text": "GitHub", "url": "https://github.com/sharrpas/pmagate" }
      ]
    },
    {
      "name": "Qball",
      "image": "images/bili-right.jpg",
      "description": "Management platform for billiard clubs.",
      "technologies": ["Laravel", "PHP", "MySQL"],
      "links": [
        { "text": "Live", "url": "https://qball.ir/managers" },
        { "text": "GitHub", "url": "https://github.com/sharrpas/pool" }
      ]
    }
  ],

  "gallery": [
    { "title": "3rd Place — 1st ACM Student Coding Competition, Kurdistan Province", "year": "2021", "image": "images/gallery/CamScanner 10-06-2023 11.03_2.jpg" },
    { "title": "5th Place Nationally — Windows Programming / Algorithmic Thinking, Student Research Festival", "year": "2021", "image": "images/gallery/CamScanner 10-06-2023 11.03_4.jpg" },
    { "title": "Participant — ICT Challenge 7, Sharif University of Technology", "year": "2022", "image": "images/gallery/CamScanner 10-06-2023 11.03_3.jpg" },
    { "title": "Award — CHP Show, Sulaymaniyah", "year": "2023", "image": "images/gallery/1697107487730.jpg", "link": "https://www.instagram.com/p/Cxs6cHxIJ8-/" }
  ]
};
