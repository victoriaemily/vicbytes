// Everything the site says lives in this file.

export const profile = {
  name: 'Victoria Chen',
  intro: 'Software engineer at JPMorgan Chase, working on an ETF exchange trading platform.',
  email: 'victoria.c6140@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/victoriaemily' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/victoriaemilychen/' },
  ],
};

// Newest first. Dates are 'YYYY-MM'; leave out `end` for a current role.
// Sides, dot positions and dot sizes (time spent) are worked out from this list.
export const roles = [
  {
    title: 'Software Engineer',
    org: 'JPMorgan Chase',
    start: '2025-07',
    points: [
      'Build a high-throughput ETF exchange trading platform in Java and Spring Boot, executing securities in real time across distributed systems.',
      'Own code from design through deployment, with unit, mock and end-to-end tests.',
    ],
  },
  {
    title: 'Software Engineering Intern',
    org: 'JPMorgan Chase',
    start: '2024-05',
    end: '2024-08',
    points: [
      'Built and shipped a documentation app in React and Express that connects to firm APIs to prevent duplicate documents.',
      'Added ownership and access controls so managers can track new and edited documents.',
    ],
  },
  {
    title: 'Vice President',
    org: 'TAMU Datathon',
    start: '2024-01',
    end: '2024-12',
    points: [
      'Helped plan and run hackathons, workshops and data competitions, including a datathon with over 200 participants.',
    ],
  },
  {
    title: 'President',
    org: 'Society of Asian Scientists and Engineers',
    start: '2023-04',
    end: '2024-05',
    points: [
      'Led a Texas A&M chapter of more than 150 active members, focused on service and professional development.',
    ],
  },
  {
    title: 'HPC Student Technician',
    org: 'Texas A&M High Performance Research Computing',
    start: '2023-02',
    end: '2025-05',
    points: [
      'Built a real-time dashboard showing cluster use and job queues.',
      'Solved scheduling, environment and performance problems for researchers in materials science, bioinformatics and fluid dynamics.',
    ],
  },
  {
    title: 'B.S. Computer Engineering',
    org: 'Texas A&M University',
    start: '2021-08',
    end: '2025-05',
    points: [],
  },
];

export const skills = [
  {
    label: 'Languages and systems',
    items: ['Java', 'C++', 'C', 'Python', 'JavaScript', 'TypeScript', 'Verilog', 'Bash', 'Linux'],
  },
  {
    label: 'Frameworks and libraries',
    items: ['Spring Boot', 'Node.js', 'Next.js', 'React', 'MongoDB', 'NumPy', 'Pandas', 'Matplotlib'],
  },
];
