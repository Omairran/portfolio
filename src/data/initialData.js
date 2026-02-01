export const initialData = {
  profile: {
    name: "Umair Ahmad",
    title: "Computer Science Student | Software Engineering | Machine Learning",
    tagline: "Transforming ideas into elegant code solutions",
    email: "umair.ahmad@example.com",
    phone: "+92 XXX XXXXXXX",
    location: "Mianwali, Pakistan",
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
    resumeUrl: "/resume.pdf",
    about: `Passionate Computer Science student at Namal University with a strong foundation in software engineering and machine learning. I specialize in building full-stack applications, implementing ML solutions, and creating innovative systems that solve real-world problems.

With hands-on experience in Python, C++, and modern web technologies, I bring both theoretical knowledge and practical implementation skills to every project. My work spans from AI-powered recommendation systems to comprehensive e-commerce platforms.`
  },
  
  education: [
    {
      id: "edu1",
      degree: "Bachelor of Science in Computer Science",
      institution: "Namal University Mianwali",
      period: "2022 - 2026",
      description: "Focusing on Software Engineering and Machine Learning",
      achievements: [
        "Dean's List for Academic Excellence",
        "Active member of CS Society"
      ]
    }
  ],
  
  skills: {
    languages: [
      { name: "Python", level: 90 },
      { name: "C++", level: 85 },
      { name: "SQL", level: 80 },
      { name: "HTML/CSS", level: 90 },
      { name: "JavaScript", level: 85 }
    ],
    frameworks: [
      { name: "React", level: 85 },
      { name: "Node.js", level: 80 },
      { name: "TensorFlow", level: 75 },
      { name: "Tailwind CSS", level: 90 }
    ],
    core: [
      "Object-Oriented Programming (OOP)",
      "Data Structures & Algorithms (DSA)",
      "Database Management Systems (DBMS)",
      "Software Development Life Cycle (SDLC)",
      "Machine Learning & AI",
      "Web Development"
    ],
    tools: [
      "Git & GitHub",
      "MySQL",
      "Visual Studio Code",
      "Firebase",
      "Postman"
    ],
    soft: [
      "Problem Solving",
      "Team Collaboration",
      "Communication",
      "Time Management",
      "Critical Thinking"
    ]
  },
  
  projects: [
    {
      id: "proj1",
      title: "MrDresser - AI Outfit Recommendation System",
      description: "An intelligent wardrobe management system that uses machine learning to recommend personalized outfit combinations based on weather, occasion, and user preferences. Features image recognition for clothing categorization and style matching algorithms.",
      tech: ["Python", "TensorFlow", "OpenCV", "Flask", "React"],
      github: "https://github.com/yourusername/mrdresser",
      liveDemo: "",
      featured: true,
      category: "Machine Learning",
      videoUrl: "",
      videoType: "", // 'youtube', 'drive', 'mp4'
      thumbnailUrl: "",
      highlights: [
        "Implemented CNN-based image classification for clothing detection",
        "Created recommendation algorithm with 85% accuracy",
        "Built RESTful API for seamless frontend integration"
      ]
    },
    {
      id: "proj2",
      title: "Catopia - Full-Stack E-Commerce Platform",
      description: "A comprehensive e-commerce solution for pet products featuring secure payment integration, real-time inventory management, user authentication, and an intuitive admin dashboard for order processing and analytics.",
      tech: ["React", "Node.js", "Express", "MongoDB", "Stripe"],
      github: "https://github.com/yourusername/catopia",
      liveDemo: "https://catopia-demo.netlify.app",
      featured: true,
      category: "Web Development",
      videoUrl: "",
      videoType: "",
      thumbnailUrl: "",
      highlights: [
        "Implemented secure JWT authentication and authorization",
        "Integrated Stripe payment gateway with webhook handling",
        "Built responsive UI with cart management and order tracking"
      ]
    },
    {
      id: "proj3",
      title: "Forest Fire Detection System",
      description: "Machine learning model for early forest fire detection using satellite imagery and environmental data. Utilizes ensemble learning techniques to predict fire probability with high accuracy, enabling timely intervention.",
      tech: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib"],
      github: "https://github.com/yourusername/forest-fire-detection",
      liveDemo: "",
      featured: true,
      category: "Machine Learning",
      videoUrl: "",
      videoType: "",
      thumbnailUrl: "",
      highlights: [
        "Achieved 92% accuracy using Random Forest classifier",
        "Processed and analyzed 10,000+ data points",
        "Created data visualization dashboard for predictions"
      ]
    },
    {
      id: "proj4",
      title: "University Blood Bank Database System",
      description: "A comprehensive database management system for university blood bank operations, featuring donor registration, blood inventory tracking, request management, and emergency notification system.",
      tech: ["MySQL", "PHP", "HTML/CSS", "JavaScript"],
      github: "https://github.com/yourusername/blood-bank-db",
      liveDemo: "",
      featured: false,
      category: "Database",
      videoUrl: "",
      videoType: "",
      thumbnailUrl: "",
      highlights: [
        "Designed normalized database schema with 12+ tables",
        "Implemented complex SQL queries for blood matching",
        "Created admin panel for inventory management"
      ]
    },
    {
      id: "proj5",
      title: "Babu Shona - Toy Programming Language",
      description: "A custom-designed toy programming language interpreter built from scratch, featuring lexical analysis, parsing, and execution of basic programming constructs. Created for educational purposes to understand compiler design.",
      tech: ["C++", "Flex", "Bison"],
      github: "https://github.com/yourusername/babu-shona",
      liveDemo: "",
      featured: false,
      category: "Systems Programming",
      videoUrl: "",
      videoType: "",
      thumbnailUrl: "",
      highlights: [
        "Implemented lexer and parser using Flex and Bison",
        "Supported variables, loops, conditionals, and functions",
        "Built symbol table and semantic analyzer"
      ]
    }
  ],
  
  experience: [
    {
      id: "exp1",
      title: "Teaching Assistant",
      company: "Namal University",
      period: "Sep 2024 - Present",
      description: "Assisting in Introduction to Programming course, helping students understand fundamental concepts of programming and problem-solving.",
      responsibilities: [
        "Conducted lab sessions for 50+ students",
        "Graded assignments and provided constructive feedback",
        "Mentored students on programming best practices"
      ]
    }
  ]
};

// Schema for Firestore documents
export const COLLECTIONS = {
  PROFILE: 'profile',
  EDUCATION: 'education',
  SKILLS: 'skills',
  PROJECTS: 'projects',
  EXPERIENCE: 'experience',
  ADMIN: 'admin'
};

// Helper function to validate video URLs
export const validateVideoUrl = (url, type) => {
  if (!url) return { valid: false };
  
  switch (type) {
    case 'youtube':
      const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+/;
      return { valid: youtubeRegex.test(url) };
    case 'drive':
      const driveRegex = /^https:\/\/drive\.google\.com\/.+/;
      return { valid: driveRegex.test(url) };
    case 'mp4':
      return { valid: url.endsWith('.mp4') };
    default:
      return { valid: false };
  }
};

// Extract YouTube video ID
export const getYouTubeId = (url) => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
};

// Convert Google Drive URL to embed URL
export const getDriveEmbedUrl = (url) => {
  const fileId = url.match(/[-\w]{25,}/);
  return fileId ? `https://drive.google.com/file/d/${fileId[0]}/preview` : null;
};
