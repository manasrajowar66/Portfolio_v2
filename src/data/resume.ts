// All portfolio content lives here — edit this file to update the site.

export const profile = {
  name: "Manas Rajowar",
  role: "Full-Stack Software Engineer",
  tagline:
    "Every great product tells a story. I write mine in code — turning ambitious ideas into fast, elegant experiences that captivate, perform, and scale.",
  location: "Bankura, India",
  email: "manasrajowar66@gmail.com",
  resumeFile: "/resume.pdf",
  typewriterRoles: [
    "Full-Stack Engineer",
    "React & Next.js Developer",
    "Node.js Backend Engineer",
    "Real-Time Systems Builder",
  ],
  socials: {
    github: "https://github.com/manasrajowar66",
    linkedin: "https://www.linkedin.com/in/manas-rajowar-3b0b981a3/",
    leetcode: "https://leetcode.com/manasrajowar66",
    geeksforgeeks: "https://auth.geeksforgeeks.org/user/manasrajowar66",
  },
};

export const stats = [
  { value: 4, suffix: "+", label: "Years of Experience" },
  { value: 6, suffix: "+", label: "Products Shipped" },
  { value: 300, suffix: "+", label: "LeetCode Problems Solved" },
  { value: 15, suffix: "+", label: "Technologies Mastered" },
];

export const about = {
  paragraphs: [
    "I'm a Software Engineer at Think Future Technologies with 4+ years of experience taking products from idea to production. I've built sales-insight monetization platforms, real-time admin dashboards, scheduling systems, and proctored assessment portals — owning features end to end across the stack.",
    "My sweet spot is real-time, data-heavy applications: WebSocket-driven collaboration, role-based dashboards, secure authentication flows, and relational schemas optimized for high-frequency updates. I care deeply about clean architecture, smooth UX, and shipping things that hold up under real users.",
  ],
};

export interface WorkProject {
  name: string;
  points: string[];
}

export interface Role {
  title: string;
  projects: WorkProject[];
}

export const experience = {
  company: "Think Future Technologies",
  period: "March 2022 — Present",
  roles: [
    {
      title: "Software Engineer L2",
      projects: [
        {
          name: "BUYintent — Sales Insight Monetization Platform",
          points: [
            "Designed the full lead flow: insight upload → vendor matching → deal conversion → automatic payout.",
            "Added secure chat and contract features for direct communication between buyers and sellers.",
            "Developed a dashboard to track lead progress, conversion rates, and total earnings.",
          ],
        },
        {
          name: "Dhanuka FL Admin Portal",
          points: [
            "Designed real-time dashboards with multi-level filtering and CSV exports.",
            "Implemented role-based access and conditional notification systems.",
            "Built hierarchical reporting tools for field-level data operations.",
          ],
        },
        {
          name: "Scheduling & Collaboration Platform (TIE)",
          points: [
            "Engineered OTP-secured authentication and calendar-based event management.",
            "Integrated CometChat for real-time group messaging and community posts.",
            "Designed map-based event control and automated appointment reminders.",
          ],
        },
      ],
    },
    {
      title: "Software Engineer L1",
      projects: [
        {
          name: "Assessment & Proctoring Application (Exam Portal)",
          points: [
            "Rebuilt UI for responsiveness and smoother UX across devices.",
            "Developed test systems with coding (Judge0 API) and MCQ support.",
            "Enabled camera-based proctoring and real-time candidate tracking.",
            "Created a resume builder with PDF & DOCX export.",
          ],
        },
      ],
    },
  ] as Role[],
};

export interface PersonalProject {
  name: string;
  short: string;
  points: string[];
  tech: string[];
  github?: string;
  live?: string;
  accent: string;
}

export const projects: PersonalProject[] = [
  {
    name: "Sprinto",
    short: "Real-Time Agile Project Management Platform",
    points: [
      "Scalable project collaboration system with workspace hierarchy, projects, and task pipelines.",
      "GitHub Webhooks capture repository activity and map it to project workflows.",
      "Relational schema and queries optimized for high-frequency updates.",
      "Real-time multi-user synchronization powered by WebSockets.",
    ],
    tech: [
      "Next.js",
      "Node.js",
      "Prisma",
      "PostgreSQL",
      "WebSockets",
      "GitHub Webhooks",
      "shadcn/ui",
    ],
    github: "https://github.com/manasrajowar66",
    live: "https://sprinto-roan.vercel.app/",
    accent: "from-amber-400 to-orange-600",
  },
  {
    name: "Graph-Based Notes System",
    short: "Interactive Knowledge Graph for Notes",
    points: [
      "Interactive graph-based notes app with a two-panel layout (graph + details) for smooth navigation, editing, and linking.",
      "Node.js + PostgreSQL backend exposing APIs for notes, relationships, and user management.",
      "Redis caching to speed up note retrieval and reduce database load.",
      "Dockerized monorepo deployed on Render for easy CI/CD and scalability.",
    ],
    tech: [
      "React",
      "TypeScript",
      "TailwindCSS",
      "shadcn/ui",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "Docker",
    ],
    github: "https://github.com/manasrajowar66",
    accent: "from-rose-500 to-red-700",
  },
];

export const skills = [
  {
    category: "Languages",
    items: ["TypeScript", "JavaScript", "C++", "Java"],
  },
  {
    category: "Frameworks & Libraries",
    items: [
      "React",
      "Next.js",
      "Angular",
      "Node.js",
      "Spring Boot",
      "WebSocket",
      "shadcn/ui",
    ],
  },
  {
    category: "Databases & Caching",
    items: ["PostgreSQL", "SQL", "MongoDB", "Redis"],
  },
  {
    category: "Cloud & Deployment",
    items: ["Docker", "AWS", "GCP", "Azure"],
  },
  {
    category: "Testing",
    items: ["Jest", "Enzyme"],
  },
];

export const education = [
  {
    degree: "B.Tech — Electronics & Communication",
    institution: "Jalpaiguri Govt Engineering College",
    period: "2018 – 2022",
    score: "CGPA 8.2",
  },
  {
    degree: "Higher Secondary (12th, WBCHSE)",
    institution: "Bankura Municipal High School",
    period: "2016 – 2018",
    score: "84.2%",
  },
  {
    degree: "Secondary (10th, WBBSE)",
    institution: "Bankura Municipal High School",
    period: "2016",
    score: "82.2%",
  },
];

export const codingProfiles = [
  {
    platform: "LeetCode",
    detail: "300+ problems solved",
    url: profile.socials.leetcode,
  },
  {
    platform: "CodeChef",
    detail: "3★ (highest rating, 2022)",
    url: "https://www.codechef.com/",
  },
  {
    platform: "GeeksForGeeks",
    detail: "Active problem solver",
    url: profile.socials.geeksforgeeks,
  },
];
