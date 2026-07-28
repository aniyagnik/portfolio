export const blankResumeData = {
  personalInfo: {
    fullName: "",
    title: "",
    subtitle: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    github: "",
    leetcode: "",
    portfolio: "",
    summary: ""
  },
  experience: [
    {
      id: "exp-blank-1",
      company: "Company Name",
      location: "City, Country or Remote",
      role: "Job Title / Role",
      duration: "2023 - Present",
      type: "Full-Time",
      description: "Brief team or project overview.",
      highlights: [
        "Key achievement or metric (e.g. Optimized API endpoints, boosting throughput by 30%).",
        "Collaborated with cross-functional teams to deliver key features on deadline."
      ],
      skills: ["Skill 1", "Skill 2"]
    }
  ],
  projects: [
    {
      id: "proj-blank-1",
      title: "Project Name",
      subtitle: "Short Tagline",
      category: "Web / AI",
      github: "https://github.com/username/project",
      website: "https://project.demo.app",
      highlights: [
        "Implemented high-performance core architecture.",
        "Integrated modern APIs and user interface components."
      ],
      tags: ["React", "TypeScript", "Node.js"]
    }
  ],
  skills: {
    fullStack: ["JavaScript", "TypeScript", "React", "Node.js", "Express", "PostgreSQL"],
    aiMl: ["Python", "TensorFlow", "FastAPI", "Pandas", "PyTorch"],
    toolsCloud: ["Git", "Docker", "AWS/Azure", "CI/CD", "Linux"]
  },
  education: [
    {
      degree: "Degree / Specialization",
      institution: "University / Institute Name",
      score: "CGPA / Grade",
      year: "2020 - 2024",
      location: "City, Country"
    }
  ],
  certifications: [
    "Certification or Honor Title"
  ]
};

export const initialResumeData = {
  personalInfo: {
    fullName: "Anirudh Shankar Yagnik",
    title: "Full Stack Web Developer & ML Enthusiast",
    subtitle: "Currently pursuing M.Tech at NSUT in CSE",
    email: "ani789yagnik@gmail.com",
    phone: "",
    location: "Delhi, India",
    linkedin: "https://www.linkedin.com/in/anirudhyagnik/",
    github: "https://github.com/aniyagnik",
    leetcode: "https://leetcode.com/u/ani789yagnik/",
    portfolio: "https://aniyagnik.github.io/portfolio/",
    summary: "High-impact Full Stack & AI Engineer pursuing M.Tech in CSE at Netaji Subhas University of Technology (NSUT). Experienced in building scalable microservices, cloud infrastructure on Azure with Terraform & Kubernetes, and deploying state-of-the-art AI/ML models with FastAPI and React."
  },
  experience: [
    {
      id: "exp-1",
      company: "Minds2Mentor Technology (Bangalore)",
      location: "Remote",
      role: "Software Development Engineer",
      duration: "Recent",
      type: "Full-Time",
      description: "An e-commerce website based in Dubai to deliver items to customers from registered different companies.",
      highlights: [
        "Redesigned the UI with TypeScript, improving UX, reducing code length by 30%, and enhancing maintainability. Integrated Chart.js for better data visualization.",
        "Optimized loading times by 25% through refactoring, tested 50+ API endpoints using Postman, and fixed bugs, improving API reliability by 30%.",
        "Developed admin group privileges for 3+ user roles and implemented authentication using Passport.js.",
        "Built 15+ REST API endpoints and business logic with Express.js and SQL, ensuring robust system functionality.",
        "Created an interactive chatbot for quick order placement, reducing manual order processing time by 60%."
      ],
      skills: ["TypeScript", "React", "Express.js", "SQL", "Passport.js", "Chart.js", "Postman"]
    },
    {
      id: "exp-2",
      company: "Rashi (New York)",
      location: "Remote",
      role: "Full-Stack AI Engineer",
      duration: "Recent",
      type: "Full-Time",
      description: "Cloud-native AI infrastructure and multi-tenant SaaS engineering.",
      highlights: [
        "Managed cloud infrastructure using Terraform for IaC and automated resource provisioning in Azure.",
        "Configured multi-environment DNS (Dev/Staging/Prod) to ensure secure routing and environment isolation.",
        "Developed CI/CD GitHub Actions pipelines for both frontend and backend, managing deployments on Azure Kubernetes Service (AKS).",
        "Conducted unit and load testing to validate code reliability and system performance under high traffic.",
        "Optimized async background tasks using Redis and established real-time observability via Prometheus and Grafana.",
        "Integrated MSAL and OAuth SSO with the application for secure authentication process and added Multi-Tenant B2B/B2C features with different usergroup Authorization.",
        "Setup end-to-end workflow to upload the user datasets directly to azure storage account via SAS link with set expiry limit."
      ],
      skills: ["Terraform", "Azure", "AKS", "Kubernetes", "Docker", "Redis", "Prometheus", "Grafana", "MSAL/OAuth", "CI/CD"]
    }
  ],
  projects: [
    {
      id: "proj-1",
      title: "Gen Vision",
      subtitle: "Computer Vision & Deep Learning Platform",
      category: "ML",
      github: "https://github.com/aniyagnik/gen-vision",
      website: "https://genvision.demo.app",
      modelLink: "https://huggingface.co/models/genvision",
      highlights: [
        "Performed exploratory data analysis to detect skew, handled class imbalance via augmentation, and achieved 94.4% accuracy on a held-out test set.",
        "Preprocessed images with OpenCV and PIL, handling resizing, grayscale conversion, normalization and did hyperparameter tuning for accurate model predictions.",
        "Built a FastAPI backend, deployed on Render, and integrated with the frontend."
      ],
      tags: ["Python", "OpenCV", "PIL", "FastAPI", "Render", "Deep Learning"]
    },
    {
      id: "proj-2",
      title: "NeuroBrief",
      subtitle: "AI Video Summarization & Quiz Generator",
      category: "ML",
      github: "https://github.com/aniyagnik/neurobrief",
      website: "https://neurobrief.demo.app",
      highlights: [
        "Developed a tool to automatically generate video summaries and quizzes using Whisper for transcription and Mixtral for summarization.",
        "Used FFmpeg for audio extraction and delivered bullet / paragraph summaries in real time.",
        "Designed with a front-end for file uploads and quiz feedback integration."
      ],
      tags: ["Whisper", "Mixtral LLM", "FFmpeg", "FastAPI", "React", "AI Summarization"]
    },
    {
      id: "proj-3",
      title: "WeShare",
      subtitle: "Social Networking Service Platform",
      category: "MERN",
      github: "https://github.com/aniyagnik/weshare",
      website: "https://weshare.demo.app",
      highlights: [
        "A SNS with functionalities like sign-up/login, uploading posts, viewing profiles, web-lock and social feeds."
      ],
      tags: ["MongoDB", "Express", "React", "NodeJS", "JWT"]
    },
    {
      id: "proj-4",
      title: "Breast Cancer Detection",
      subtitle: "Machine Learning Diagnostic Classifier",
      category: "ML",
      github: "https://github.com/aniyagnik/breast-cancer-detection",
      website: "https://colab.research.google.com/drive/174ATRx3LLqxnnEBcgk6j8QiJ2r48XkQA",
      highlights: [
        "Trained classification models on medical dataset achieving high specificity and recall for early diagnostic insights."
      ],
      tags: ["Python", "Scikit-Learn", "Pandas", "Google Colab", "ML"]
    },
    {
      id: "proj-5",
      title: "Real-Time Chat App",
      subtitle: "Multi-room Socket Instant Messaging",
      category: "MERN",
      github: "https://github.com/aniyagnik/chatapp",
      website: "https://chatapp.demo.app",
      highlights: [
        "Offers to chat with friends on login. Can send messages to multiple users at a given time with option of personal chat."
      ],
      tags: ["React", "NodeJS", "Socket.io", "Express"]
    }
  ],
  skills: {
    fullStack: [
      "JavaScript", "TypeScript", "Java", "Python", "ReactJS", "VueJS", "HTML5", "CSS3",
      "NodeJS", "FastAPI", "Flask", "Express.js",
      "SQL", "NoSQL", "ElasticSearch", "COSMOS DB", "MySQL", "MongoDB (Mongoose)"
    ],
    aiMl: [
      "Linear Algebra", "Calculus", "Statistics", "Python", "TensorFlow", "Keras",
      "Pandas", "NumPy", "Matplotlib", "OpenCV", "Whisper", "Mixtral LLM",
      "Machine Learning & Deep Learning Algorithms"
    ],
    toolsCloud: [
      "C++", "TypeScript", "Redis", "Data Structures & Algorithms", "Git", "Linux",
      "Docker", "Kubernetes (AKS)", "Terraform (IaC)", "CI/CD (GitHub Actions)", "Azure", "Prometheus", "Grafana"
    ]
  },
  education: [
    {
      degree: "M.Tech Computer Science Engineering",
      institution: "Netaji Subhas University of Technology (NSUT)",
      score: "8.22 CGPA",
      year: "2024 - 2026",
      location: "Delhi, India"
    },
    {
      degree: "B.Tech Computer Science Engineering",
      institution: "Guru Gobind Singh Indraprastha University (MSIT)",
      score: "8.42 CGPA / 84.20%",
      year: "2017 - 2021",
      location: "Delhi, India"
    },
    {
      degree: "CBSE - XIIth (PCM)",
      institution: "Universal Public School",
      score: "93.40 %",
      year: "2017",
      location: "Delhi, India"
    },
    {
      degree: "CBSE - Xth",
      institution: "Universal Public School",
      score: "9.5 CGPA",
      year: "2015",
      location: "Delhi, India"
    }
  ],
  certifications: [
    "Introduction to Machine Learning",
    "Introduction to Applied ML",
    "Introduction to Statistics",
    "Machine Learning in Production",
    "Artificial Intelligence - Data Science",
    "Web Development using Node.JS"
  ]
};
