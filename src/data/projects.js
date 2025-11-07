// src/data/projects.js
export const PROJECTS = [
  
    {
    id: "restaurant-info",
    title: "Restaurant Information System",
    description:
      "Full-stack web app with reservations, menus, and admin dashboard built with Laravel.",
    tags: ["Laravel", "PHP", "MySQL", "Bootstrap"],
    images: [
      "/projects/resto-1.png",
      "/projects/resto-2.png",
      "/projects/resto-3.png",
    ],
    live: null,
    code: "https://github.com/yourname/restaurant-information-system",
    caseStudy: {
      role: "Full-stack Developer",
      goal: "To create a restaurant reservation and management system with authentication and dashboards.",
      tech: ["Laravel", "Blade", "MySQL", "Bootstrap", "Chart.js"],
      highlights: [
        "Implemented MVC structure with role-based authentication",
        "Built user-friendly admin dashboard and analytics",
        "Designed relational database with multiple models",
      ],
      learning:
        "My first full-stack app with real-world business logic — improved my problem-solving and data design skills.",
    },
  },
  {
    id: "diet-optimizer",
    title: "Diet Optimizer",
    description:
      "A smart web-based meal planner that calculates personalized nutrition goals using PHP algorithms and database logic.",
    tags: ["PHP", "MySQL", "HTML", "CSS"],
    images: [
      "/projects/diet-1.png",
      "/projects/diet-2.png",
      "/projects/diet-3.png",
    ],
    live: null,
    code: "https://github.com/yourname/diet-optimizer",
    caseStudy: {
      role: "Team Developer",
      goal: "To create a personalized diet recommendation system based on user goals (gain, lose, maintain).",
      tech: ["PHP", "MySQL", "HTML", "CSS", "GitLab"],
      highlights: [
        "Developed TDEE/BMR-based recommendation algorithm",
        "Fetched and optimized meals dynamically from database",
        "Implemented user interaction forms with real-time feedback",
      ],
      learning:
        "This project helped me understand how backend logic supports real personalized features even with limited data.",
    },
  },
  {
    id: "call-center-virt",
    title: "Call Center Virtualization",
    description:
      "Automated call center simulation using Ansible, Bash, and Debian-based virtual machines.",
    tags: ["Ansible", "Bash", "Linux", "Networking"],
    images: [
      "/projects/call-1.webp",
      "/projects/call-2.webp",
    ],
    live: null,
    code: "https://github.com/yourname/call-center-virtualization",
    caseStudy: {
      role: "Project Lead",
      goal: "To simulate a call center infrastructure using virtual machines communicating in a shared network.",
      tech: ["Ansible", "Bash", "Debian", "VirtualBox"],
      highlights: [
        "Built an automated `main.sh` script to create full VM topology",
        "Configured inter-VM networking and file sharing (NFS)",
        "Created an HTML front page to trigger simulated calls",
      ],
      learning:
        "This project deepened my understanding of network automation and system orchestration with Ansible.",
    },
  },
  {
    id: "little-lemon",
    title: "Little Lemon Website",
    description:
      "Responsive restaurant booking and menu page made during the Coursera Frontend course.",
    tags: ["React", "Chakra UI", "Responsive Design"],
    images: [
      "/projects/lemon-1.png",
    ],
    live: "https://your-live-demo-url.example",
    code: "https://github.com/yourname/little-lemon",
    caseStudy: {
      role: "Frontend Developer",
      goal: "To create a responsive restaurant website using React components and form validation.",
      tech: ["React", "Chakra UI", "JavaScript"],
      highlights: [
        "Developed form validation for bookings",
        "Created responsive layout with reusable components",
      ],
      learning:
        "Helped me improve UI composition and understand component-based architecture.",
    },
  },
];
