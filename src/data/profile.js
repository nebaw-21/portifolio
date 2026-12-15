// Single source of truth for all portfolio content.
// Update this file to change what the site shows.

import awsImage from "../assets/aws.jpg";
import kurazImage from "../assets/kuraz.jpg";
import titoImage from "../assets/tito.jfif";

import movieApp from "../assets/movie_app.jpg";
import chromeExtension from "../assets/chrome.jpg";
import paypal from "../assets/paypal.avif";
import ecommerceFrontend from "../assets/frontend.jpg";
import aiChatbot from "../assets/ai-chatbot-apps.jpg";
import financialDashboard from "../assets/financial.jpg";
import ticTacToe from "../assets/tec-tac-toe.jpg";
import guessGame from "../assets/guess.jpg";
import hotel from "../assets/hotel.jpg";
import todo from "../assets/todo.png";
import quiz from "../assets/quiz.webp";
import portfolio from "../assets/portifolio.jpg";
import youtubeConverter from "../assets/video_to_audio.png";
import songApp from "../assets/song.jpg";

export const profile = {
  name: "Nebiyu Zewge Gedilu",
  shortName: "Nebiyu Zewge",
  title: "AI Model Evaluation & Training Specialist",
  subtitle: "Software Engineer",
  roles: [
    "AI Model Evaluation",
    "SWE Benchmark Engineering",
    "Terminal-Bench Tasks",
    "RLHF & Rubric Design",
    "Full-Stack Engineering",
  ],
  summary:
    "AI Training & Evaluation Engineer with hands-on experience evaluating LLM responses, assessing reasoning quality, UI behavior, and system logic. Experienced in structured feedback, annotation quality control, and improving model reliability across domains. Background in full-stack development (React, Next.js, TypeScript, Node.js, FastAPI, Laravel) and AI/ML prototyping. Comfortable with remote collaboration and delivering production-ready evaluation work.",
  email: "zewgenebiyu@gmail.com",
  phone: "+251 966 600 710",
  location: "Addis Ababa, Ethiopia",
  resume: "/Nebiyu_Zewge_Resume.pdf",
  socials: {
    github: "https://github.com/nebaw-21",
    linkedin: "https://www.linkedin.com/in/nebiyu-zewge-620960241/",
    telegram: "https://t.me/nebaw_21",
    instagram: "https://www.instagram.com/nebiyu_zewge",
  },
  availability: "Open to AI evaluation & engineering roles",
};

export const stats = [
  { value: "4", label: "Open-source repos turned into SWE benchmarks" },
  { value: "2+", label: "Years in AI training & evaluation" },
  { value: "50+", label: "Students mentored at GDG" },
  { value: "15", label: "Projects shipped on GitHub" },
];

export const focusAreas = [
  {
    icon: "FlaskConical",
    title: "Benchmarks & Verifiers",
    text: "Fail-to-pass / pass-to-pass SWE tasks, oracle runs and difficulty gates that frontier agents can't solve trivially.",
  },
  {
    icon: "Terminal",
    title: "Agentic Terminal Tasks",
    text: "Dockerized Terminal-Bench environments with deterministic, reward-hack-resistant test verifiers.",
  },
  {
    icon: "Brain",
    title: "RLHF & Rubrics",
    text: "Preference ranking, Chain-of-Thought grading rubrics and multi-turn prompts that expose model failures.",
  },
  {
    icon: "Layers",
    title: "Full-Stack Systems",
    text: "Production platforms with React, Next.js, FastAPI, Django and Laravel — from architecture to deployment.",
  },
];

export const experiences = [
  {
    role: "Software Engineer Expert",
    company: "Ethiopian Artificial Intelligence Institute",
    period: "2026 — Present",
    location: "Addis Ababa",
    current: true,
    tags: ["Full-Stack", "Architecture", "Analytics"],
    points: [
      ["Mesob platform:", "served as Full-Stack Developer, building end-to-end features and helping deliver a production system used to solve real-world problems."],
      ["Architecture:", "designed and implemented scalable architecture, integrated APIs, and maintained core system components for Mesob."],
      ["AI Assistant Analytics:", "developing analytics features that support AI assistant performance monitoring and insights."],
    ],
  },
  {
    role: "SWE Task & Benchmark Engineer",
    company: "AfterQuery",
    period: "2025 — Present",
    location: "Remote",
    current: true,
    tags: ["SWE-Bench", "Docker", "GPU", "Verifiers"],
    points: [
      ["Fail-to-pass / pass-to-pass SWE tasks:", "built tasks on open-source repositories including Browser Use, YOLO (Ultralytics), yt-dlp and vcluster, where hidden tests fail before the reference patch and pass after it."],
      ["Oracle and difficulty gates:", "validated every task with oracle runs (reference solution must pass) and easy / difficulty gates, keeping only tasks that frontier agents could not solve trivially."],
      ["Long-horizon CPU and GPU tasks:", "built multi-step agentic tasks that run long CPU- and GPU-bound workloads, with verifiers that check results at the end of the run."],
      ["Data for frontier AI labs:", "delivered SWE training and evaluation data for AfterQuery's AI-lab clients, with Dockerized environments, task instructions and verifier tests."],
    ],
  },
  {
    role: "AI Trainer, SWE / PR Editor",
    company: "Revelo",
    period: "2024 — 2026",
    location: "Remote",
    tags: ["RLHF", "Rubrics", "CoT", "Python", "JavaScript"],
    points: [
      ["PR Editor on SWE-style coding datasets:", "turned real GitHub pull requests into training tasks with clear problem statements, fail-to-pass / pass-to-pass tests and reproducible Docker environments."],
      ["Grading rubrics:", "wrote and applied rubrics for code quality and Chain-of-Thought reasoning on multi-step software engineering problems."],
      ["RLHF preference ranking:", "ranked responses on correctness, safety and constraints such as time and memory complexity."],
      ["Multi-turn coding prompts:", "wrote prompts on system design and algorithms that exposed model failures; debugged AI-generated Python and JavaScript and documented edge cases."],
    ],
  },
  {
    role: "AI Training Engineer, Terminal-Bench",
    company: "Turing",
    period: "2024 — 2026",
    location: "Remote",
    tags: ["Terminal-Bench", "Agents", "Docker"],
    points: [
      ["Authored Terminal-Bench agentic tasks:", "Dockerized environments, task instructions, reference solutions and automated test verifiers that score agents in a real terminal."],
      ["Calibrated task difficulty", "against frontier coding agents and checked that tests were deterministic, fair and resistant to reward hacking."],
    ],
  },
  {
    role: "AI/ML Engineer",
    company: "iCog Labs",
    period: "2024 — 2026",
    location: "Addis Ababa",
    tags: ["PyTorch", "TensorFlow", "scikit-learn", "Research"],
    points: [
      ["AI research:", "conducted research across multiple domains and implemented findings into practical software solutions."],
      ["ML prototypes:", "developed machine learning prototypes using Python, TensorFlow, PyTorch, and scikit-learn."],
      ["Production integration:", "collaborated with engineering teams to integrate AI models into production systems."],
    ],
  },
];

export const skillGroups = [
  {
    title: "AI Training & Evaluation",
    icon: "Gauge",
    accent: "from-indigo-400 to-amber-400",
    items: ["SWE task creation", "Terminal-Bench / Harbor tasks", "Rubric design", "RLHF", "SFT", "Red-teaming", "Benchmark & verifier design", "LLM evaluation", "Prompt engineering"],
  },
  {
    title: "LLMs & ML",
    icon: "Brain",
    accent: "from-sky-400 to-sky-400",
    items: ["llama.cpp", "Whisper", "MCP", "RAG", "LangChain", "PyTorch", "MLflow", "Feast"],
  },
  {
    title: "Infrastructure",
    icon: "Boxes",
    accent: "from-emerald-400 to-teal-400",
    items: ["Kubernetes", "Helm", "Argo CD", "Docker", "Ansible", "Jenkins", "Keycloak", "Apache Ranger"],
  },
  {
    title: "Data Platform",
    icon: "Database",
    accent: "from-amber-300 to-orange-400",
    items: ["Apache Iceberg", "Spark", "Trino", "Kafka", "Debezium", "Airflow", "NiFi", "Superset", "OpenMetadata", "Hive Metastore"],
  },
  {
    title: "Web & Databases",
    icon: "Globe",
    accent: "from-amber-300 to-rose-400",
    items: ["FastAPI", "Django", "Next.js", "React", "Node.js", "Laravel", "PostgreSQL", "MongoDB"],
  },
  {
    title: "Languages",
    icon: "Code2",
    accent: "from-indigo-400 to-indigo-400",
    items: ["Python", "TypeScript", "JavaScript", "SQL", "C++", "Java"],
  },
];

// Logos for the scrolling marquee (react-icons/si names)
export const marquee = [
  ["SiPython", "Python"],
  ["SiPytorch", "PyTorch"],
  ["SiTensorflow", "TensorFlow"],
  ["SiLangchain", "LangChain"],
  ["SiDocker", "Docker"],
  ["SiKubernetes", "Kubernetes"],
  ["SiHelm", "Helm"],
  ["SiArgo", "Argo CD"],
  ["SiApachekafka", "Kafka"],
  ["SiApachespark", "Spark"],
  ["SiApacheairflow", "Airflow"],
  ["SiMlflow", "MLflow"],
  ["SiFastapi", "FastAPI"],
  ["SiDjango", "Django"],
  ["SiReact", "React"],
  ["SiNextdotjs", "Next.js"],
  ["SiTypescript", "TypeScript"],
  ["SiPostgresql", "PostgreSQL"],
  ["SiMongodb", "MongoDB"],
  ["SiKeycloak", "Keycloak"],
];

export const education = {
  degree: "BSc Software Engineering",
  school: "Addis Ababa Science and Technology University",
  period: "10/2021 — 06/2025",
  location: "Addis Ababa, Ethiopia",
};

export const leadership = {
  org: "Google Developer Groups",
  role: "Backend Mentor",
  period: "2023 — 2024",
  location: "Addis Ababa, Ethiopia",
  text: "Mentored 50+ students in Python, Django and SQL across 5 real-world projects.",
};

export const certificates = [
  {
    id: 1,
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "Oct 2024",
    image: awsImage,
    description: "Cloud fundamentals, core AWS services, security and architectural best practices.",
  },
  {
    id: 2,
    title: "Kuraz Internship Certificate",
    issuer: "Kuraz Technologies",
    date: "Summer 2024",
    image: kurazImage,
    description: "Awarded on completing a summer internship at Kuraz as a Backend Developer.",
  },
];

export const testimonials = [
  {
    name: "Tito Frezer",
    image: titoImage,
    link: "https://www.linkedin.com/in/tito-frezer-3227661b8/",
    role: "Internship management platform project",
    text: "I worked with Nebiyu on a web-based project that was in high demand for our company (an internship management platform). He is a great developer with solid frontend experience, especially React.js and UI/UX design. He was also disciplined and committed throughout the whole project. I highly recommend working with him.",
  },
];

export const projects = [
  { id: 0, title: "Movie App", image: movieApp, link: "https://github.com/nebaw-21/movie-app.git", tags: ["React", "Vite", "TMDB API", "Tailwind"], description: "Browse, search and explore movies via the TMDB API, with details, new-release notifications and sharable favorites.", featured: true },
  { id: 6, title: "E-commerce Backend", image: ecommerceFrontend, link: "https://github.com/nebaw-21/ecomm-backend.git", tags: ["Laravel", "PHP", "REST"], description: "A Laravel backend with robust routing, dependency injection, ORM-based data access and real-time event broadcasting.", featured: true },
  { id: 3, title: "E-commerce Frontend", image: ecommerceFrontend, link: "https://github.com/nebaw-21/ecommerce-frontend.git", tags: ["React", "Tailwind"], description: "A responsive storefront foundation built with React and Tailwind CSS, easy to customize and extend.", featured: true },
  { id: 9, title: "Hotel Management", image: hotel, link: "https://github.com/nebaw-21/hotel_template.git", tags: ["React", "Vite"], description: "A hotel management front end built with React and Vite, set up with HMR and ESLint for a fast workflow.", featured: true },
  { id: 4, title: "AI Chatbot App", image: aiChatbot, link: "https://github.com/nebaw-21/chatbot_integration.git", tags: ["AI", "Chatbot", "React"], description: "A chatbot integration bringing a conversational AI assistant into a web app.", featured: true },
  { id: 12, title: "Portfolio Website", image: portfolio, link: "https://github.com/nebaw-21/portifolio.git", tags: ["React", "Tailwind", "Framer Motion", "Docker"], description: "This site — an animated, Dockerized portfolio built with React, Tailwind CSS and Framer Motion.", featured: true },
  { id: 5, title: "Financial Dashboard", image: financialDashboard, link: "https://github.com/nebaw-21/financial_dashboard_app.git", tags: ["Dashboard", "Charts"], description: "A dashboard for tracking and visualizing financial data.", featured: true },
  { id: 1, title: "Movie Recommendation Extension", image: chromeExtension, link: "https://github.com/nebaw-21/Movies_Recommendation_chrome_extension.git", tags: ["Chrome Extension", "JavaScript"], description: "A Chrome extension that recommends movies right from the browser." },
  { id: 2, title: "PayPal React Integration", image: paypal, link: "https://github.com/nebaw-21/paypal_integration.git", tags: ["React", "PayPal"], description: "PayPal checkout integrated into a React application." },
  { id: 13, title: "YouTube to MP3 Converter", image: youtubeConverter, link: "https://github.com/nebaw-21/video_to_audio_converter.git", tags: ["Media", "Converter"], description: "Converts YouTube videos to MP3 audio." },
  { id: 14, title: "Song Web App", image: songApp, link: "https://github.com/nebaw-21/songapp_frontend.git", tags: ["React", "Music"], description: "A front end for browsing and managing songs." },
  { id: 11, title: "React Quiz App", image: quiz, link: "https://github.com/nebaw-21/Quiz_web_app.git", tags: ["React"], description: "An interactive quiz web app built with React." },
  { id: 10, title: "To-Do List App", image: todo, link: "https://github.com/nebaw-21/To_do_List_app.git", tags: ["JavaScript"], description: "A clean task manager for organizing daily to-dos." },
  { id: 7, title: "Tic-Tac-Toe Game", image: ticTacToe, link: "https://github.com/nebaw-21/Tec-Tac-Toe-game.git", tags: ["JavaScript", "Game"], description: "The classic two-player game in the browser." },
  { id: 8, title: "Simple Guess Game", image: guessGame, link: "https://github.com/nebaw-21/simple_guess_game.git", tags: ["JavaScript", "Game"], description: "A number-guessing game with instant feedback." },
];
