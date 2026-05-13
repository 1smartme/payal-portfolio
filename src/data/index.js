export const personalInfo = {
  name: "Payal Shete",
  role: "AI & Full Stack Developer",
  tagline:
    "Building intelligent, scalable, and impactful digital solutions using MERN, AI, and modern web technologies.",
  email: "payalshete2003@gmail.com",
  phone: "+91 9307068048",
  typingRoles: [
    "AI Developer",
    "MERN Stack Developer",
    "Full Stack Engineer",
    "Research-Oriented Developer",
    "Problem Solver",
  ],
  socials: {
    github: "https://github.com/1smartme",
    linkedin: "https://www.linkedin.com/in/payal-shete",
    gfg: "https://www.geeksforgeeks.org/profile/user_p3am3trbyk",
    hackerrank: "https://www.hackerrank.com/profile/payalshete2003",
  },
};

export const skills = [
  {
    category: "Frontend",
    items: ["React.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "FlaskAPI"],
  },
  {
    category: "Databases",
    items: ["MongoDB", "PostgreSQL", "MySQL"],
  },
  {
    category: "AI / ML",
    items: ["Python", "Machine Learning", "WebGazer.js", "Adaptive Learning"],
  },
  {
    category: "Tools",
    items: ["GitHub", "VS Code", "Postman", "Android Studio"],
  },
];

export const projects = [
  {
    id: 1,
    title: "AI-Powered Dyslexia Detection & Adaptive Learning Platform",
    shortTitle: "Dyslexia AI Platform",
    github: "https://github.com/1smartme/Dyslexia",
    category: "AI / ML",
    accent: "from-violet-500 to-purple-700",
    accentSolid: "#8b5cf6",
    description:
      "An intelligent platform that detects dyslexia risk using real-time eye tracking and ML scoring, then adapts learning content accordingly.",
    longDescription:
      "Built to bridge the gap in early dyslexia diagnosis, this platform combines WebGazer.js eye-tracking with a Flask-powered ML pipeline to compute a real-time risk score. The React frontend then dynamically serves adaptive learning games, speech feedback, and a detailed analytics dashboard — all personalised to the child's assessed risk level.",
    features: [
      "Eye tracking via WebGazer.js",
      "ML risk scoring",
      "Adaptive learning games",
      "Speech feedback",
      "Analytics dashboard",
    ],
    tech: ["React.js", "FlaskAPI", "Python", "PostgreSQL", "WebGazer.js"],
    architecture: [
      { step: "01", title: "Eye Tracking Layer", desc: "WebGazer.js captures gaze coordinates at 60 fps directly in the browser — no hardware required." },
      { step: "02", title: "ML Risk Engine", desc: "Gaze data is streamed to a Flask API where a trained scikit-learn model computes a dyslexia risk score." },
      { step: "03", title: "Adaptive Content Router", desc: "Risk score drives a content-routing algorithm that selects appropriate learning games and difficulty levels." },
      { step: "04", title: "Speech Feedback Module", desc: "Web Speech API provides real-time audio feedback, reinforcing correct responses and guiding learners." },
      { step: "05", title: "Analytics Dashboard", desc: "PostgreSQL stores session data; React charts visualise progress trends for educators and parents." },
    ],
    challenges: [
      "Achieving sub-100 ms eye-tracking latency in the browser without native APIs",
      "Synchronising React UI state with asynchronous Flask ML inference responses",
      "Designing adaptive difficulty logic that responds meaningfully to borderline risk scores",
    ],
    future: [
      "Replace scikit-learn model with a fine-tuned deep learning classifier for higher accuracy",
      "Integrate an AI tutor assistant using an LLM for conversational learning support",
      "Add multilingual content packs to serve non-English speaking learners",
    ],
    featured: true,
  },
  {
    id: 2,
    title: "Disaster Response Management Platform",
    shortTitle: "DisasterHelp",
    github: "https://github.com/1smartme/DisasterHelp",
    category: "Full Stack",
    accent: "from-rose-500 to-orange-600",
    accentSolid: "#f43f5e",
    description:
      "A real-time disaster management system with live alerts, shelter locator, and role-based access control.",
    longDescription:
      "Designed for emergency coordinators and affected citizens alike, this MERN platform uses WebSockets to push live disaster alerts and shelter availability updates. JWT-secured role-based access ensures coordinators, volunteers, and citizens each see a tailored interface.",
    features: [
      "Live alerts via WebSockets",
      "Geolocation shelter locator",
      "JWT authentication",
      "Role-based access control",
      "Incident reporting",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    architecture: [
      { step: "01", title: "WebSocket Event Bus", desc: "Socket.io broadcasts disaster events to all connected clients in real time with sub-second latency." },
      { step: "02", title: "Geolocation Engine", desc: "Browser Geolocation API + Haversine formula ranks nearby shelters by distance dynamically." },
      { step: "03", title: "Auth & RBAC Layer", desc: "JWT tokens with role claims gate API routes; middleware enforces coordinator vs citizen permissions." },
      { step: "04", title: "MongoDB Data Store", desc: "Flexible document schema handles heterogeneous incident types and shelter metadata efficiently." },
    ],
    challenges: [
      "Maintaining consistent WebSocket state across page refreshes and reconnections",
      "Handling geolocation permission denials gracefully with fallback UI",
      "Preventing privilege escalation through strict server-side role validation",
    ],
    future: [],
    featured: true,
  },
  {
    id: 3,
    title: "TourGuru Travel Guide Application",
    shortTitle: "TourGuru",
    github: "https://github.com/1smartme/Tour-Guru-Application",
    category: "Full Stack",
    accent: "from-cyan-500 to-blue-600",
    accentSolid: "#06b6d4",
    description:
      "A comprehensive travel guide app helping users discover destinations, plan trips, and explore local attractions.",
    longDescription:
      "TourGuru lets travellers search destinations, browse curated attraction lists, and build personalised itineraries — all backed by a Node/MongoDB REST API.",
    features: ["Destination discovery", "Trip planning", "Local attractions", "Itinerary builder"],
    tech: ["React.js", "Node.js", "MongoDB"],
    architecture: [
      { step: "01", title: "Search & Filter API", desc: "Express REST endpoints support full-text search and category filtering across destination documents." },
      { step: "02", title: "Itinerary Builder", desc: "Client-side drag-and-drop lets users reorder attractions; state is persisted to MongoDB on save." },
    ],
    challenges: [],
    future: [],
    featured: false,
  },
  {
    id: 4,
    title: "Stone Paper Scissors Game",
    shortTitle: "SPS Game",
    github: "https://github.com/1smartme/Stone-Paper-Scissors",
    category: "Frontend",
    accent: "from-emerald-500 to-teal-600",
    accentSolid: "#10b981",
    description:
      "An interactive browser-based Stone Paper Scissors game with smooth animations and score tracking.",
    longDescription:
      "A polished vanilla JS game featuring animated hand gestures, a persistent score tracker, and a responsive layout — built as a deep-dive into DOM manipulation and CSS animation.",
    features: ["Animated hand gestures", "Score tracking", "Responsive layout", "Keyboard support"],
    tech: ["JavaScript", "HTML5", "CSS3"],
    architecture: [
      { step: "01", title: "Game Logic Engine", desc: "Pure JS state machine handles move validation, winner determination, and score updates." },
      { step: "02", title: "CSS Animation Layer", desc: "Keyframe animations on SVG hand icons provide tactile visual feedback for each round result." },
    ],
    challenges: [],
    future: [],
    featured: false,
  },
];

export const achievements = [
  {
    title: "IEEE Web Queen's Challenge 2025",
    desc: "Winner",
    icon: "trophy",
  },
  {
    title: "Animated Video Making Competition",
    desc: "3rd Runner-Up",
    icon: "medal",
  },
  {
    title: "Female Lead — Anti-Ragging Committee",
    desc: "Leadership Role",
    icon: "shield",
  },
  {
    title: "ITSA Committee",
    desc: "Management Executive",
    icon: "star",
  },
];

export const certifications = [
  {
    title: "GFG DSA Certificate",
    issuer: "GeeksforGeeks",
    color: "from-green-500 to-emerald-600",
  },
  {
    title: "HackerRank SQL Certificate",
    issuer: "HackerRank",
    color: "from-green-400 to-teal-500",
  },
  {
    title: "Python Bootcamp Certificate",
    issuer: "Udemy",
    color: "from-violet-500 to-purple-600",
  },
];

export const codingProfiles = [
  {
    platform: "GitHub",
    username: "1smartme",
    url: "https://github.com/1smartme",
    // Static — GitHub API requires auth token; values are honest estimates
    stats: [
      { label: "Repositories", value: "10+" },
      { label: "Followers",    value: "—"   },
      { label: "Stars Earned", value: "—"   },
    ],
    color: "from-[#6e40c9] to-[#4c1d95]",
    accent: "#a78bfa",
  },
  {
    platform: "GeeksforGeeks",
    username: "user_p3am3trbyk",
    url: "https://www.geeksforgeeks.org/profile/user_p3am3trbyk",
    // Real stats from profile screenshot — live fetch attempted first, these are accurate fallbacks
    stats: [
      { label: "Problems Solved", value: "324"  },
      { label: "Coding Score",    value: "790"  },
      { label: "Institute Rank",  value: "#48"  },
      { label: "Longest Streak",  value: "12d"  },
      { label: "POTDs Solved",    value: "55"   },
    ],
    color: "from-[#16a34a] to-[#15803d]",
    accent: "#4ade80",
  },
  {
    platform: "HackerRank",
    username: "payalshete2003",
    url: "https://www.hackerrank.com/profile/payalshete2003",
    // Static — HackerRank has no public API
    stats: [
      { label: "Badges",       value: "5+" },
      { label: "Certificates", value: "2"  },
      { label: "Stars",        value: "4★" },
    ],
    color: "from-[#059669] to-[#0d9488]",
    accent: "#34d399",
  },
];

export const chatbotResponses = {
  greet: [
    "Hi! I'm Payal's AI assistant. Ask me about her projects, skills, or how to contact her!",
    "Hello! I can tell you all about Payal Shete — her work, skills, and achievements. What would you like to know?",
  ],
  projects: `Payal has built some amazing projects:\n\n1. 🧠 AI-Powered Dyslexia Detection Platform — eye tracking + ML + adaptive learning\n2. 🚨 Disaster Response Management Platform — real-time alerts + WebSockets\n3. ✈️ TourGuru Travel Guide Application\n4. 🎮 Stone Paper Scissors Game\n\nAsk me about any specific project!`,
  skills: `Payal's tech stack:\n\n• Frontend: React.js, JavaScript, HTML5, CSS3, Tailwind CSS\n• Backend: Node.js, Express.js, FlaskAPI\n• Databases: MongoDB, PostgreSQL, MySQL\n• AI/ML: Python, Machine Learning, WebGazer.js\n• Tools: GitHub, VS Code, Postman`,
  contact: `You can reach Payal at:\n\n📧 payalshete2003@gmail.com\n📞 +91 9307068048\n💼 linkedin.com/in/payal-shete\n🐙 github.com/1smartme`,
  achievements: `Payal's achievements:\n\n🏆 IEEE Web Queen's Challenge 2025 — Winner\n🥉 Animated Video Making Competition — 3rd Runner-Up\n🛡️ Female Lead — Anti-Ragging Committee\n⭐ ITSA Committee — Management Executive`,
  research: `Payal has a research paper accepted at ICTIS 2026 in Bangkok, Thailand (Paper ID: 406) on AI-driven educational accessibility — focused on making education more inclusive using AI.`,
  default: `I'm not sure about that, but I can tell you about Payal's projects, skills, achievements, research, or contact info. What interests you?`,
};
