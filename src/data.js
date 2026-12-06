// All content comes from the resume. Edit here to update the site.
export const profile = {
  name: "P. Jayachandra Reddy",
  short: "Jayachandra",
  role: "React.js Developer",
  tagline: "Frontend Developer",
  email: "pandikuntajayachandra@gmail.com",
  phone: "+91 7569540565",
  linkedin: "https://linkedin.com/in/jaya-chandra-1596892b0",
  github: "https://github.com/jayachandra7569",
  resume: "/Jayachandra-Reddy-Resume.pdf",
  summary:
    "Frontend developer who builds responsive web applications with React.js, JavaScript, HTML5 and CSS3. I write reusable components, integrate REST APIs, manage application state and design clean, user-friendly interfaces. I work with Git, GitHub and Vite, and I'm looking to contribute to a development team and keep growing."
};

export const skills = [
  { group: "Programming", items: ["JavaScript", "Python"] },
  { group: "Frontend", items: ["React.js", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"] },
  { group: "Tools", items: ["Git", "GitHub", "VS Code", "Vite"] },
  { group: "Practices", items: ["REST API integration", "Reusable component design", "Responsive design", "Code review"] },
  { group: "AI & Productivity", items: ["Prompt engineering", "AI-assisted development", "ChatGPT / Claude", "GitHub Copilot", "AI API integration (REST)"] }
];

export const projects = [
  {
    id: "agrismart",
    name: "AgriSmart",
    full: "Smart Agriculture Monitoring and Farmer Support Platform",
    live: "https://agrismart-alpha-ten.vercel.app/",
    code: "https://github.com/jayachandra7569/AgriSmart",
    tone: "green",
    stack: ["React.js", "JavaScript", "HTML5", "CSS3", "Node.js", "MongoDB", "REST API"],
    points: [
      "Web platform that gives farmers essential farming information in one dashboard.",
      "Integrated weather APIs to show current conditions and forecasts.",
      "Built crop information, market price tracking and farmer profile management.",
      "Designed a responsive dashboard and reusable React components."
    ]
  },
  {
    id: "shopkart",
    name: "Shop Kart",
    full: "Modern E-Commerce Web Application",
    live: "https://shopkart-three-self.vercel.app/",
    code: "https://github.com/jayachandra7569",
    tone: "amber",
    stack: ["React.js", "JavaScript", "HTML5", "CSS3", "Vite", "Context API", "Local Storage"],
    points: [
      "Responsive e-commerce app with clean layouts and reusable React components.",
      "Product search, sorting, category filtering, wish list and cart with stock management and discount calculations.",
      "User authentication, profile management, checkout, order tracking and an admin dashboard using Context API and Local Storage.",
      "Optimized for mobile, tablet and desktop, deployed on Vercel through GitHub."
    ]
  }
];

export const education = [
  { school: "Sri Venkateswara University, Tirupati", degree: "Master of Computer Applications (MCA)", period: "2024 – 2026", score: "CGPA 7.8" },
  { school: "Andhra University, Visakhapatnam", degree: "B.Sc., Science & Computers", period: "", score: "Score 7.25" },
  { school: "R.K.S.R Govt. Junior College", degree: "Intermediate (12th), MPC", period: "", score: "Score 7.09" },
  { school: "R.K.S.R Govt. High School", degree: "SSC (10th)", period: "", score: "Score 6.2" }
];

export const certifications = [
  { title: "UI With React JS Training", issuer: "Achievers IT", date: "Dec 2023 – Apr 2024" },
  { title: "Python", issuer: "HackerRank", date: "Dec 2026" }
];