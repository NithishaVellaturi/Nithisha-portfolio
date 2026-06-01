export type NavigationItem = {
  label: string
  href: string
}

export type StatItem = {
  label: string
  value: string
  suffix?: string
}

export type SkillItem = {
  name: string
  proficiency: number
}

export type SkillCategory = {
  title: string
  description: string
  skills: SkillItem[]
}

export type ExperienceItem = {
  role: string
  company: string
  location: string
  period: string
  responsibilities: string[]
}

export type ProjectSlide = {
  title: string
  eyebrow: string
  description: string
  metrics: string[]
  view: 'analytics' | 'lookup' | 'risk'
}

export type EducationItem = {
  title: string
  institution: string
  period: string
  result: string
}

export type LeadershipItem = {
  title: string
  period: string
  description: string
  highlights: string[]
}

export type SocialLink = {
  label: string
  href: string
  kind: 'github' | 'mail' | 'phone' | 'resume'
}

export const portfolioData = {
  personal: {
    name: 'Nithisha Vellaturi',
    shortName: 'Nithisha',
    title: 'Frontend Developer | React Developer',
    tagline:
      'Passionate Frontend Developer specializing in React.js, TypeScript, and modern web technologies.',
    introPill: 'Open to frontend and React opportunities',
    email: 'nithishavellaturi@gmail.com',
    phone: '+91 9347792898',
    phoneHref: 'tel:+919347792898',
    location: 'Ongole, Andhra Pradesh, India',
    resumeHref: '/nithisha-vellaturi-resume.pdf',
    githubProfile: 'https://github.com/vellaturinithisha',
    profileImageSrc: '/Nithisha.jpeg',
    profileImageAlt: 'Portrait of Nithisha Vellaturi',
    profileImagePosition: '50% 8%',
    profileImageScale: 1.28,
  },
  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Leadership', href: '#leadership' },
    { label: 'Contact', href: '#contact' },
  ] satisfies NavigationItem[],
  heroRotatingLabels: [
    'React.js product interfaces',
    'TypeScript-first frontend systems',
    'Responsive UI with modern polish',
  ],
  heroHighlights: [
    'React.js',
    'TypeScript',
    'Tailwind CSS',
    'Framer Motion',
    'Responsive UI',
  ],
  about: {
    summary:
      'I am a computer science graduate with a strong foundation in frontend development, building responsive, user-focused interfaces with React.js, TypeScript, and modern CSS systems. I enjoy translating complex requirements into clean, maintainable UI architecture that feels intuitive across devices.',
    mindset:
      'My approach combines engineering discipline, continuous learning, and practical problem-solving. I am energized by shipping polished experiences, collaborating in reviews, and steadily leveling up through real product work.',
    strengths: [
      'Engineering mindset grounded in structured problem solving and clean implementation.',
      'Consistent learner focused on modern frontend patterns, performance, and UI quality.',
      'Collaborative developer who values maintainability, testing, and thoughtful feedback.',
    ],
    stats: [
      { label: 'CGPA', value: '7.9', suffix: '/10' },
      { label: 'Internship Experience', value: '01' },
      { label: 'Projects Completed', value: '05', suffix: '+' },
      { label: 'Technologies Known', value: '4', suffix: '+' },
    ] satisfies StatItem[],
  },
  skills: [
    {
      title: 'Frontend',
      description: 'Building polished interfaces, design systems, and responsive flows.',
      skills: [
        { name: 'React.js', proficiency: 92 },
        { name: 'TypeScript', proficiency: 88 },
        { name: 'HTML5', proficiency: 95 },
        { name: 'CSS3', proficiency: 93 },
        { name: 'Tailwind CSS', proficiency: 90 },
        { name: 'JavaScript', proficiency: 91 },
      ],
    },
    {
      title: 'Programming',
      description: 'Applying core programming fundamentals with clarity and structure.',
      skills: [{ name: 'Java', proficiency: 82 }],
    },
    {
      title: 'Tools',
      description: 'Everyday tooling for development workflow, collaboration, and productivity.',
      skills: [
        { name: 'Git', proficiency: 84 },
        { name: 'VS Code', proficiency: 92 },
        { name: 'MS Office', proficiency: 86 },
      ],
    },
  ] satisfies SkillCategory[],
  experience: [
    {
      role: 'Frontend Developer Intern',
      company: 'Yuga Yatra Retail (OPC) Private Limited',
      location: 'Bangalore',
      period: 'Oct 2025 - Dec 2025',
      responsibilities: [
        'Developed responsive user interfaces aligned with product requirements and usability goals.',
        'Participated in code reviews and incorporated feedback to improve implementation quality.',
        'Improved code quality and maintainability through cleaner component structure and consistent styling.',
        'Assisted in testing and debugging to support more stable frontend releases.',
        'Collaborated with development teams to deliver features with better consistency and speed.',
      ],
    },
  ] satisfies ExperienceItem[],
  project: {
    eyebrow: 'Featured Project',
    name: 'TrackSecure',
    subtitle: 'Phone Number Intelligence & Analytics Platform',
    description:
      'TrackSecure is a production-oriented phone number intelligence platform designed like a modern SaaS product. It combines number lookup workflows, data visualization, public-first search access, and structured backend services for responsive, high-trust user experiences.',
    techStack: [
      'React.js',
      'TypeScript',
      'Tailwind CSS',
      'Spring Boot',
      'PostgreSQL',
      'Recharts',
    ],
    features: [
      'Modern SaaS dashboard',
      'Interactive analytics',
      'Phone number lookup',
      'Search history tracking',
      'Data visualization',
      'Real-time data management',
      'Responsive UI',
      'Enterprise architecture',
    ],
    liveDemoHref:
      'mailto:nithishavellaturi@gmail.com?subject=TrackSecure%20Live%20Demo%20Request',
    sourceHref: 'https://github.com/vellaturinithisha/Phone-Number-Tracking-',
    note: 'Live walkthrough access can be shared directly on request.',
  },
  projectSlides: [
    {
      title: 'Analytics Dashboard',
      eyebrow: 'SaaS Overview',
      description:
        'Live metrics, top carriers, risk distribution, and recent lookup activity presented in a high-clarity dashboard.',
      metrics: ['Total searches', 'Risk trends', 'Carrier concentration'],
      view: 'analytics',
    },
    {
      title: 'Phone Intelligence Lookup',
      eyebrow: 'Search Flow',
      description:
        'Lookup workflows surface number validity, carrier insights, regional data, risk status, and structured history panels.',
      metrics: ['Phone validation', 'Carrier insight', 'History tracking'],
      view: 'lookup',
    },
    {
      title: 'Risk & Status Context',
      eyebrow: 'Trust Signals',
      description:
        'Spam analysis, verification status, and readable UI signals work together to deliver fast decision-making context for every lookup.',
      metrics: ['Spam score', 'Verification', 'Status badges'],
      view: 'risk',
    },
  ] satisfies ProjectSlide[],
  education: [
    {
      title: 'Bachelor of Technology (CSE)',
      institution: 'QIS College of Engineering and Technology',
      period: '2020 - 2024',
      result: 'CGPA: 7.9/10',
    },
    {
      title: 'Intermediate',
      institution: 'Sri Chaitanya Junior College',
      period: '2018 - 2020',
      result: 'Score: 86%',
    },
    {
      title: 'SSC',
      institution: 'Sri Chaitanya Techno School',
      period: '2017 - 2018',
      result: 'CGPA: 9.5',
    },
  ] satisfies EducationItem[],
  leadership: [
    {
      title: 'Executive Member - Film Committee',
      period: 'Oct 2025 - Dec 2025',
      description:
        'Contributed to planning, coordination, and execution within the film committee while strengthening communication and teamwork skills.',
      highlights: [
        'Supported event coordination and committee execution with accountability.',
        'Worked closely with peers to keep tasks organized and timely.',
        'Strengthened communication, collaboration, and ownership in group settings.',
      ],
    },
    {
      title: 'Collaborative Team Contributor',
      period: 'Ongoing',
      description:
        'Bring a calm, dependable working style focused on clear communication, review culture, and continuous improvement.',
      highlights: [
        'Comfortable receiving and applying code review feedback.',
        'Prioritize maintainable UI decisions over quick fixes.',
        'Approach team work with reliability, curiosity, and follow-through.',
      ],
    },
    {
      title: 'Continuous Learning Mindset',
      period: 'Ongoing',
      description:
        'Actively deepen frontend expertise through hands-on projects, modern tooling, and practical experimentation.',
      highlights: [
        'Exploring modern React patterns and TypeScript best practices.',
        'Focused on UI polish, responsiveness, and accessible interaction design.',
        'Using project work to sharpen both technical depth and product thinking.',
      ],
    },
  ] satisfies LeadershipItem[],
  socials: [
    { label: 'GitHub', href: 'https://github.com/vellaturinithisha', kind: 'github' },
    { label: 'Email', href: 'mailto:nithishavellaturi@gmail.com', kind: 'mail' },
    { label: 'Call', href: 'tel:+919347792898', kind: 'phone' },
    { label: 'Resume', href: '/nithisha-vellaturi-resume.pdf', kind: 'resume' },
  ] satisfies SocialLink[],
}
