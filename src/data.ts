import { Project, Experience, Education, Skill, Certification } from './types';

export const personalDetails = {
  name: "Polepalli Chandu",
  title: "Software Developer | AI Intern | Machine Learning Enthusiast",
  location: "Hyderabad, Telangana, India",
  email: "chanduchandupolepalli@gmail.com",
  phone: "+91 8519806206",
  linkedin: "https://www.linkedin.com/in/polepalli-chandu-94009030b",
  github: "https://github.com/CHANDU-POLEPALLI",
  about: "Passionate Computer Science graduate with strong knowledge in Python, Java, SQL, Machine Learning, Web Development, and AI. Currently working as an AI Intern at Genesys Info X and looking for Software Developer opportunities to solve real-world problems through robust software engineering and smart intelligent systems.",
};

export const educationList: Education[] = [
  {
    id: "edu-1",
    institution: "Sree Dattha Institute of Engineering and Science",
    degree: "Bachelor of Technology",
    field: "Computer Science and Engineering",
    grade: "8.0 CGPA",
    duration: "2021 - 2025",
    location: "Hyderabad, Telangana, India"
  }
];

export const experienceList: Experience[] = [
  {
    id: "exp-1",
    role: "AI Intern",
    company: "Genesys Info X",
    location: "Hyderabad, India",
    duration: "April 2026 - Present",
    isCurrent: true,
    responsibilities: [
      "Developing and testing sophisticated Machine Learning models to analyze high-dimensional complex datasets, optimizing accuracy and prediction speeds.",
      "Conducting robust Data Preprocessing pipeline implementations involving cleaning, scaling, handling missing values, and engineering informative features.",
      "Building modular Python applications for state-of-the-art AI systems and integrating algorithmic pipelines.",
      "Designing, testing, and debugging software structures to ensure high performance, maintainability, and clean code principles.",
      "Collaborating on real-time enterprise-grade projects, participating in code reviews, sprint cycles, and client requirement analysis."
    ]
  }
];

export const projectsList: Project[] = [
  {
    id: "proj-1",
    title: "ML Approaches for Failure Prediction",
    description: "Developed a predictive maintenance machine learning model that forecasts failures in mechanical components using historical maintenance telemetry data.",
    longDescription: "A comprehensive predictive analytics system that reads sensor readings, temperature logs, rotational speed, and operating durations to classify and forecast mechanical faults before they happen. Utilized Scikit-learn for training Random Forests and Gradient Boosting models, Pandas/NumPy for feature engineering, and constructed an intuitive dashboard to visualize probability of failure and schedule preventive shutdowns.",
    technologies: ["Python", "Machine Learning", "Scikit-learn", "Pandas", "NumPy", "Matplotlib"],
    githubUrl: "https://github.com/CHANDU-POLEPALLI",
    liveUrl: "https://github.com/CHANDU-POLEPALLI",
    category: "ml-ai",
    featured: true
  },
  {
    id: "proj-2",
    title: "Online Shopping Cart System",
    description: "A robust terminal-to-hybrid Python application featuring a secure login system, reactive shopping cart, dynamic billing, automated payment validation, and file persistence.",
    longDescription: "Engineered a secure e-commerce simulation showcasing object-oriented software patterns in Python. Implemented structured file handling to store inventory logs and user profiles securely, designed automated regex-based card/payment validation, and engineered detailed invoice generation with responsive ASCII menus.",
    technologies: ["Python", "OOP", "File Handling", "Regex", "Text Database"],
    githubUrl: "https://github.com/CHANDU-POLEPALLI",
    liveUrl: "https://github.com/CHANDU-POLEPALLI",
    category: "python",
    featured: true
  },
  {
    id: "proj-3",
    title: "Online Cooking Classes Website",
    description: "Responsive multi-page digital web catalog for managing scheduled culinary classes, complete with user registration forms and persistent relational SQL database structures.",
    longDescription: "Designed and implemented a rich client-facing catalog showing interactive layouts for global cooking courses. Created structured SQL schemas to catalog user registrations, class schedules, and chef profiles, writing optimization-focused queries for enrollment lookups.",
    technologies: ["HTML5", "CSS3", "JavaScript", "SQL", "Relational Database"],
    githubUrl: "https://github.com/CHANDU-POLEPALLI",
    liveUrl: "https://github.com/CHANDU-POLEPALLI",
    category: "web-dev",
    featured: true
  }
];

export const skillsList: Skill[] = [
  // Languages
  { name: "Python", category: "Languages", level: 90, iconName: "python" },
  { name: "Java", category: "Languages", level: 85, iconName: "java" },
  { name: "C", category: "Languages", level: 80, iconName: "c" },
  { name: "C++", category: "Languages", level: 75, iconName: "cpp" },
  { name: "SQL", category: "Languages", level: 85, iconName: "sql" },

  // Web Development
  { name: "HTML5", category: "Web Development", level: 90, iconName: "html" },
  { name: "CSS3", category: "Web Development", level: 85, iconName: "css" },
  { name: "JavaScript", category: "Web Development", level: 80, iconName: "js" },
  { name: "Tailwind CSS", category: "Web Development", level: 85, iconName: "tailwind" },

  // Databases & Tools
  { name: "Git", category: "Databases & Tools", level: 85, iconName: "git" },
  { name: "GitHub", category: "Databases & Tools", level: 90, iconName: "github" },
  { name: "VS Code", category: "Databases & Tools", level: 90, iconName: "vscode" },

  // Machine Learning & AI
  { name: "Machine Learning", category: "Machine Learning & AI", level: 88, iconName: "ml" },
  { name: "Artificial Intelligence", category: "Machine Learning & AI", level: 85, iconName: "ai" },
  { name: "Scikit-Learn", category: "Machine Learning & AI", level: 82, iconName: "scikit" },
  { name: "Pandas & NumPy", category: "Machine Learning & AI", level: 88, iconName: "pandas" },

  // Core Concepts
  { name: "OOP (Object Oriented Programming)", category: "Core Concepts", level: 90, iconName: "oop" },
  { name: "Data Structures", category: "Core Concepts", level: 82, iconName: "ds" },
  { name: "File Handling", category: "Core Concepts", level: 88, iconName: "file" }
];

export const certificationsList: Certification[] = [
  {
    id: "cert-1",
    name: "Artificial Intelligence Internship",
    issuer: "Genesys Info X",
    date: "May 2026",
    credentialUrl: "https://www.linkedin.com/in/polepalli-chandu-94009030b"
  }
];
