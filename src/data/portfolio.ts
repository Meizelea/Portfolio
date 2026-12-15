/**
 * CENTRALIZED PORTFOLIO DATA
 * --------------------------
 * Edit this single file to customize all personal details, education,
 * certifications, experience, skills, projects, and contact links.
 */

export interface SocialLink {
  label: string;
  url: string;
  handle: string;
  platform: 'github' | 'linkedin' | 'twitter' | 'website' | 'email';
}

export interface StatItem {
  label: string;
  value: string;
  hint: string;
}

export interface SkillCategory {
  category: string;
  items: {
    name: string;
    level: 'Core' | 'Proficient';
  }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  projectOrCompany: string;
  period: string;
  highlights: string[];
  stack: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  highlights: string[];
}

export type CertificationCategory =
  | 'Development'
  | 'Networking & Security'
  | 'Systems & IT';

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  category: CertificationCategory;
  issued?: string;
  expires?: string;
  skills: string[];
  featured?: boolean;
}

export type ProjectCategory =
  | 'Full-Stack'
  | 'Frontend'
  | 'Systems & CLI'
  | 'Mobile UI';

export type ProjectMockupKind =
  | 'aksyon'
  | 'compets'
  | 'rpg'
  | 'ecommerce'
  | 'foodapp';

export interface ProjectItem {
  id: string;
  title: string;
  role: string;
  contextLabel: string;
  tagline: string;
  category: ProjectCategory;
  period: string;
  description: string;
  highlights: string[];
  stack: string[];
  mockup: ProjectMockupKind;
  repoUrl?: string;
  liveUrl?: string;
}

export interface PortfolioData {
  profile: {
    fullName: string;
    shortName: string;
    roleLabel: string;
    headlinePrefix: string;
    headlineAccent: string;
    infoHeadlinePrefix: string;
    infoHeadlineAccent: string;
    heroSublinePrimary: string;
    heroSublineSecondary: string;
    location: string;
    shortLocation: string;
    timezone: string;
    availability: string;
    email: string;
    phone: string;
    avatarInitials: string;
    /**
     * To add your photo later:
     * 1. Place your image inside `public/` (e.g. `public/avatar.jpg`)
     * 2. Set `avatarUrl: '/avatar.jpg'`
     */
    avatarUrl?: string;
    summary: string;
    bio: string[];
    linkedinUrl: string;
    githubUrl: string;
    socials: SocialLink[];
    stats: StatItem[];
  };
  skills: SkillCategory[];
  resumeKeySkills: string[];
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  projects: ProjectItem[];
}

export const portfolioData: PortfolioData = {
  profile: {
    fullName: 'John Edward G. Globio',
    shortName: 'John Edward Globio',
    roleLabel: 'CS Student · Software Dev',
    headlinePrefix: 'I build web apps,\ninterfaces &',
    headlineAccent: 'systems.',
    infoHeadlinePrefix: "I'm passionate about building\nsoftware that",
    infoHeadlineAccent: 'solves real problems.',
    heroSublinePrimary: '4th-year CS Student at City College of Angeles.',
    heroSublineSecondary: 'Based in Pampanga · Seeking Software Engineering OJT.',
    location: 'Hacienda, Pandacaqui, Mexico City, Pampanga',
    shortLocation: 'Mexico, Pampanga',
    timezone: 'UTC+8',
    availability: 'Seeking On-the-Job Training (OJT) / Software Engineering Internships',
    email: 'edwardglobio@gmail.com',
    phone: '09478271231',
    avatarInitials: 'JG',
    avatarUrl: '/images/avatar.jpg',
    summary:
      '4th-year Bachelor of Science in Computer Science student at City College of Angeles with practical experience in full-stack web development using React, Python, and Django. Proven ability to design role-based access systems, manage relational databases, and deploy functional software solutions. Seeking an On-the-Job Training (OJT) opportunity in order to contribute to real-world software engineering and IT operations.',
    bio: [
      'I am a 4th-year Bachelor of Science in Computer Science student at City College of Angeles (expected graduation: 2027), building on an Information Technology foundation in Mobile App & Web Development from STI College Angeles.',
      'My recent projects include an emergency response and dispatch dashboard (React + Python/Django), a localized stray pet adoption platform for Angeles City, responsive web prototypes, and systems programming in C, Java, and C#.',
    ],
    linkedinUrl: 'https://www.linkedin.com/in/john-edward-globio-415144333/',
    githubUrl: 'https://github.com/Meizelea',
    socials: [
      {
        label: 'LinkedIn',
        url: 'https://www.linkedin.com/in/john-edward-globio-415144333/',
        handle: 'in/john-edward-globio',
        platform: 'linkedin',
      },
      {
        label: 'GitHub',
        url: 'https://github.com/Meizelea',
        handle: '@Meizelea',
        platform: 'github',
      },
    ],
    stats: [
      { label: 'Projects Shipped', value: '5', hint: 'Web, mobile UI & C systems (2021–2026)' },
      { label: 'Certifications', value: '5', hint: 'freeCodeCamp & Cisco Networking Academy' },
      { label: 'Core Languages', value: '5+', hint: 'React, Python, Java, C#, C, SQL' },
      { label: 'Expected Grad', value: '2027', hint: 'B.S. Computer Science — City College of Angeles' },
    ],
  },

  resumeKeySkills: [
    'Java',
    'React',
    'HTML5/CSS',
    'SQLite',
    'SQL',
    'Git & GitHub',
    'System Analysis',
    'QA Testing & Debugging',
    'Python & Django',
    'C#',
    'Web Development',
  ],

  skills: [
    {
      category: 'Frontend & Web',
      items: [
        { name: 'React.js', level: 'Core' },
        { name: 'Web Development', level: 'Core' },
        { name: 'HTML5 / CSS3 / JavaScript', level: 'Core' },
        { name: 'Responsive & Mobile UI', level: 'Proficient' },
      ],
    },
    {
      category: 'Backend, Languages & Data',
      items: [
        { name: 'Python & Django', level: 'Core' },
        { name: 'Java', level: 'Core' },
        { name: 'C#', level: 'Core' },
        { name: 'SQL & SQLite', level: 'Proficient' },
        { name: 'C Programming', level: 'Proficient' },
      ],
    },
    {
      category: 'Engineering & Infrastructure',
      items: [
        { name: 'Git & GitHub', level: 'Core' },
        { name: 'System Analysis', level: 'Proficient' },
        { name: 'QA Testing & Debugging', level: 'Proficient' },
        { name: 'CCNA Networking & Security', level: 'Proficient' },
        { name: 'Linux & IT Essentials', level: 'Proficient' },
      ],
    },
  ],

  experience: [
    {
      id: 'exp-1',
      role: 'Web Developer',
      projectOrCompany: 'Aksyon Admin Dashboard (Thesis)',
      period: '2026',
      highlights: [
        'Built an emergency response and dispatch web application using a React frontend and Python/Django backend.',
      ],
      stack: ['React.js', 'Python', 'Django', 'SQL'],
    },
    {
      id: 'exp-2',
      role: 'Developer',
      projectOrCompany: 'ComPets: Stray Pet Adoption System',
      period: '2024 — 2025',
      highlights: [
        'Developed a localized stray pet adoption website tailored for Angeles City to connect rescued animals with potential adopters.',
        'Built browsable pet profiles, adoption inquiry workflows, and responsive web pages to streamline local shelter and community rehoming efforts.',
      ],
      stack: ['Web Development', 'HTML5/CSS', 'SQLite', 'Responsive UI'],
    },
    {
      id: 'exp-3',
      role: 'Developer',
      projectOrCompany: 'Text-Based RPG Game (C Programming)',
      period: '2023 — 2024',
      highlights: [
        'Engineered a turn-based combat system in C utilizing structures, pointers, and conditional logic to manage player stats, inventory, and enemy AI behavior.',
      ],
      stack: ['C', 'Structs & Pointers', 'CLI'],
    },
    {
      id: 'exp-4',
      role: 'Frontend Developer',
      projectOrCompany: 'E-commerce Website Prototype',
      period: '2022 — 2023',
      highlights: [
        'Built a responsive multi-page online storefront using HTML, CSS, and JavaScript, implementing product filtering and a dynamic virtual shopping cart.',
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript'],
    },
    {
      id: 'exp-5',
      role: 'Mobile Developer',
      projectOrCompany: 'Food Ordering Mobile App',
      period: '2021 — 2022',
      highlights: [
        'Designed a mobile UI for a food ordering service with menu navigation, order customization, and client-side input validation.',
      ],
      stack: ['Mobile UI', 'Client Validation'],
    },
  ],

  education: [
    {
      id: 'edu-1',
      degree: 'Bachelor of Science in Computer Science',
      field: 'Computer Science',
      institution: 'City College of Angeles',
      location: 'Angeles City, Pampanga',
      period: 'Expected Graduation: 2027',
      highlights: [
        '4th-year standing · Focus on full-stack web engineering, role-based access systems, relational databases, and system analysis.',
        'Capstone Thesis: Aksyon Admin Dashboard — emergency response & dispatch application.',
      ],
    },
    {
      id: 'edu-2',
      degree: 'IT in Mobile App & Web Development',
      field: 'Information Technology',
      institution: 'STI College Angeles',
      location: 'Angeles City, Pampanga',
      period: '2021 — 2023',
      highlights: [
        'Completed Senior High IT specialization focused on mobile UI/UX and responsive frontend web development.',
      ],
    },
  ],

  certifications: [
    {
      id: 'cert-1',
      name: 'Scientific Computing with Python Developer Certification',
      issuer: 'freeCodeCamp',
      category: 'Development',
      issued: 'Dec 2026',
      expires: 'No Expiration',
      skills: ['Python', 'Scientific Computing', 'Algorithms'],
      featured: true,
    },
    {
      id: 'cert-2',
      name: 'CCNA: Enterprise Networking, Security, and Automation',
      issuer: 'Cisco Networking Academy',
      category: 'Networking & Security',
      skills: ['Enterprise Networking', 'Security', 'Automation'],
      featured: true,
    },
    {
      id: 'cert-3',
      name: 'CCNA: Introduction to Networks',
      issuer: 'Cisco Networking Academy',
      category: 'Networking & Security',
      skills: ['TCP/IP', 'Subnetting', 'Network Fundamentals'],
    },
    {
      id: 'cert-4',
      name: 'IT Essentials: PC Hardware and Software',
      issuer: 'Cisco Networking Academy',
      category: 'Systems & IT',
      skills: ['PC Hardware', 'OS Diagnostics', 'IT Operations'],
    },
    {
      id: 'cert-5',
      name: 'Linux Essentials',
      issuer: 'Cisco Networking Academy',
      category: 'Systems & IT',
      skills: ['Linux CLI', 'Permissions', 'System Administration'],
      featured: true,
    },
  ],

  projects: [
    {
      id: 'proj-1',
      title: 'Aksyon Admin Dashboard',
      role: 'Web Developer',
      contextLabel: "Thesis, '26",
      tagline: 'Emergency response and dispatch web application with React & Django.',
      category: 'Full-Stack',
      period: '2026',
      description:
        'Built an emergency response and dispatch web application using a React frontend and Python/Django backend with role-based access workflows and real-time incident coordination.',
      highlights: [
        'React frontend paired with a Python/Django REST backend',
        'Role-based access & relational database management for emergency dispatch',
      ],
      stack: ['React.js', 'Python', 'Django', 'SQL'],
      mockup: 'aksyon',
    },
    {
      id: 'proj-2',
      title: 'ComPets: Stray Pet Adoption',
      role: 'Developer',
      contextLabel: "Angeles City, '24–'25",
      tagline: 'Localized stray pet adoption platform connecting rescues with adopters.',
      category: 'Full-Stack',
      period: '2024 — 2025',
      description:
        'Developed a localized stray pet adoption website tailored for Angeles City to connect rescued animals with potential adopters. Built browsable pet profiles, adoption inquiry workflows, and responsive web pages to streamline local shelter and community rehoming efforts.',
      highlights: [
        'Browsable pet profiles & shelter filtering tailored for Angeles City',
        'Structured adoption inquiry workflows & responsive layout',
      ],
      stack: ['Web Development', 'HTML5/CSS', 'SQLite', 'JavaScript'],
      mockup: 'compets',
    },
    {
      id: 'proj-3',
      title: 'Text-Based RPG Engine',
      role: 'Developer',
      contextLabel: "C Programming, '23–'24",
      tagline: 'Turn-based console combat engine built with C structs & pointers.',
      category: 'Systems & CLI',
      period: '2023 — 2024',
      description:
        'Engineered a turn-based combat system in C utilizing structures, pointers, and conditional logic to manage player stats, inventory, and enemy AI behavior.',
      highlights: [
        'Memory-safe state updates via C structs and pointers',
        'Turn-based combat loop, inventory system, and enemy AI state machine',
      ],
      stack: ['C', 'Structs & Pointers', 'CLI'],
      mockup: 'rpg',
    },
    {
      id: 'proj-4',
      title: 'E-Commerce Storefront Prototype',
      role: 'Frontend Developer',
      contextLabel: "Web Prototype, '22–'23",
      tagline: 'Multi-page responsive storefront with filtering and live shopping cart.',
      category: 'Frontend',
      period: '2022 — 2023',
      description:
        'Built a responsive multi-page online storefront using HTML, CSS, and JavaScript, implementing product filtering and a dynamic virtual shopping cart.',
      highlights: [
        'Interactive category/price filtering and dynamic cart state',
        'Responsive multi-page layout built with semantic HTML, CSS, and JS',
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript'],
      mockup: 'ecommerce',
    },
    {
      id: 'proj-5',
      title: 'Food Ordering Mobile App',
      role: 'Mobile Developer',
      contextLabel: "Mobile UI, '21–'22",
      tagline: 'Mobile food ordering interface with customization & input validation.',
      category: 'Mobile UI',
      period: '2021 — 2022',
      description:
        'Designed a mobile UI for a food ordering service with menu navigation, order customization, and client-side input validation.',
      highlights: [
        'Intuitive mobile menu navigation and add-on order customization',
        'Client-side input validation for checkout reliability',
      ],
      stack: ['Mobile UI', 'Validation', 'STI College Angeles'],
      mockup: 'foodapp',
    },
  ],
};
