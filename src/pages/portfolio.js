import React, { useState } from 'react';
import { FaBrain, FaTerminal, FaShieldAlt, FaComments } from "react-icons/fa";
import { SiPython } from "react-icons/si";
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';
import '../styles/portfolio.css';

export default function Portfolio() {
	const categories = {
		all: 'All Engineering',
		ai: 'AI & Computer Vision',
		fullstack: 'Full Stack & Cloud',
		mern: 'MERN & React',
		python: 'Python & FastAPI'
	};

	const projects = [
		{
			id: "proj-genvision",
			title: 'Gen Vision',
			subtitle: 'Computer Vision & Deep Learning Platform',
			keyMetric: '94.4% Accuracy',
			icon: <FaBrain />,
			summary: 'Exploratory data analysis & deep learning classifier achieving 94.4% accuracy on held-out test dataset. Image preprocessing with OpenCV & PIL, model deployment on Render with FastAPI.',
			githubLink: 'https://github.com/aniyagnik/gen-vision',
			siteLink: 'https://genvision.demo.app',
			category: categories.ai,
			tags: ["Python", "OpenCV", "PIL", "FastAPI", "Render", "Deep Learning"],
			highlights: [
				"Handled class imbalance via image augmentation strategies.",
				"Preprocessed image tensors with OpenCV & PIL with grayscale normalization.",
				"Exposed REST inference endpoints via FastAPI containerized on Render."
			],
			gradient: "linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(5, 150, 105, 0.05) 100%)",
			accentColor: "#34d399"
		},
		{
			id: "proj-neurobrief",
			title: 'NeuroBrief',
			subtitle: 'AI Video Summarization & Quiz Generator',
			keyMetric: 'Whisper + Mixtral',
			icon: <FaTerminal />,
			summary: 'Automated video transcript summarization & quiz generation suite. Utilizes OpenAI Whisper for audio extraction, Mixtral LLM for structured summarization, and FFmpeg for media stream splitting.',
			githubLink: 'https://github.com/aniyagnik/neurobrief',
			siteLink: 'https://neurobrief.demo.app',
			category: categories.ai,
			tags: ["Whisper", "Mixtral LLM", "FFmpeg", "FastAPI", "React", "AI"],
			highlights: [
				"Whisper speech-to-text pipeline with FFmpeg audio chunking.",
				"Context-aware prompt engineering with Mixtral LLM for structured quizzes.",
				"Real-time streaming feedback interface built with React."
			],
			gradient: "linear-gradient(135deg, rgba(56, 189, 248, 0.15) 0%, rgba(14, 165, 233, 0.05) 100%)",
			accentColor: "#38bdf8"
		},
		{
			id: "proj-weshare",
			title: 'WeShare',
			subtitle: 'Social Networking Service Platform',
			keyMetric: 'JWT Secured',
			icon: <FaShieldAlt />,
			summary: 'Full-stack social platform with user authentication, post creation, personal profile customization, web-lock security, and real-time social activity feed.',
			githubLink: 'https://github.com/aniyagnik/weshare',
			siteLink: 'https://weshare.demo.app',
			category: categories.mern,
			tags: ["MongoDB", "Express", "React", "NodeJS", "JWT Auth"],
			highlights: [
				"JWT token-based authentication with encrypted password hashing.",
				"MongoDB schema optimization for social graph relationships and user feeds.",
				"Responsive UI with custom post upload and media preview."
			],
			gradient: "linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(4, 120, 87, 0.05) 100%)",
			accentColor: "#10b981"
		},
		{
			id: "proj-cancer-detection",
			title: 'Breast Cancer Detection ML',
			subtitle: 'Machine Learning Diagnostic Classifier',
			keyMetric: 'ROC-AUC Pipeline',
			icon: <SiPython />,
			summary: 'Supervised classification model trained on medical diagnostic datasets achieving high sensitivity and recall for early diagnostic insights.',
			githubLink: 'https://github.com/aniyagnik/breast-cancer-detection',
			siteLink: 'https://colab.research.google.com/drive/174ATRx3LLqxnnEBcgk6j8QiJ2r48XkQA',
			category: categories.python,
			tags: ["Python", "Scikit-Learn", "Pandas", "Google Colab", "ML"],
			highlights: [
				"Feature selection and correlation matrix analysis.",
				"Cross-validation model evaluation with ROC-AUC curve analysis.",
				"Exported trained pipeline for notebook reproduction."
			],
			gradient: "linear-gradient(135deg, rgba(167, 243, 208, 0.12) 0%, rgba(16, 185, 129, 0.04) 100%)",
			accentColor: "#a7f3d0"
		},
		{
			id: "proj-chatapp",
			title: 'Real-Time Multi-Room Chat',
			subtitle: 'Instant Messaging Application',
			keyMetric: 'WebSockets Live',
			icon: <FaComments />,
			summary: 'Multi-room real-time messaging application with personal direct messaging and live presence indicators built with React, Node.js, and Socket.io.',
			githubLink: 'https://github.com/aniyagnik/chatapp',
			siteLink: 'https://chatapp.demo.app',
			category: categories.fullstack,
			tags: ["React", "NodeJS", "Socket.io", "Express", "Real-Time"],
			highlights: [
				"Bi-directional WebSocket communication with Socket.io.",
				"Multi-room channel isolation and direct peer messaging.",
				"Message history state retention and live typing indicators."
			],
			gradient: "linear-gradient(135deg, rgba(52, 211, 153, 0.15) 0%, rgba(16, 185, 129, 0.05) 100%)",
			accentColor: "#34d399"
		}
	];
	
	const [activeCategory, setActiveCategory] = useState(categories.all);
	const [selectedProject, setSelectedProject] = useState(null);

	const filteredProjects = activeCategory === categories.all 
		? projects 
		: projects.filter(p => p.category === activeCategory);

	return (
		<div className="portfolio-container">
			{/* Page Header */}
			<div className="portfolio-header">
				<h2>Engineering Projects Showcase</h2>
				<p>A curated selection of full-stack web applications, AI/ML models, and cloud infrastructure pipelines.</p>
			</div>

			{/* Filter Categories Bar */}
			<div className="portfolio-categories">
				{Object.values(categories).map((catName) => (
					<button 
						key={catName}
						className={`category-pill ${activeCategory === catName ? 'active' : ''}`}
						onClick={() => setActiveCategory(catName)}
					>
						{catName}
					</button>
				))}
			</div>

			{/* Project Cards Grid */}
			<div className="projects-grid">
				{filteredProjects.map((item) => (
					<ProjectCard 
						key={item.id} 
						project={item} 
						onSelectDetails={setSelectedProject} 
					/>
				))}
			</div>

			{/* Detailed Project Modal */}
			<ProjectModal 
				project={selectedProject} 
				onClose={() => setSelectedProject(null)} 
			/>
		</div>
	);
}
