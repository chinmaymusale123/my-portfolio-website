export type ProjectCategory = 'all' | 'space' | 'robotics' | 'ai-web';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  context: string;
  role: string;
  categories: Exclude<ProjectCategory, 'all'>[];
  summary: string;
  highlights: string[];
  tech: string[];
  featured?: boolean;
  visualType: 'geore' | 'radiation' | 'cansat' | 'sarathi' | 'arena' | 'duewise';
}

export interface SkillDomain {
  id: string;
  index: string;
  title: string;
  focus: string;
  items: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  dateOrStatus: string;
  domain: 'Cybersecurity' | 'Data & AI' | 'Robotics';
  details?: string;
}

export const PROFILE = {
  name: 'Chinmay Musale',
  tagline: 'B.Tech CSE (AI & ML) Student',
  focusAreas: ['Cybersecurity', 'Robotics', 'Space Technology'],
  location: 'Bengaluru, India',
  phone: '+91 9975874753',
  phoneHref: 'tel:+919975874753',
  email: 'chinmaymusale123@gmail.com',
  emailHref: 'mailto:chinmaymusale123@gmail.com',
  linkedin: 'https://www.linkedin.com/in/chinmay-musale-ai',
  github: 'https://github.com/chinmaymusale123',
  resumePath: '/assets/aistudio/CHINMAY_MUSALE_RESUME__2__853970d1.pdf',
  summary:
    'Second-year B.Tech student in Computer Science and Engineering (Artificial Intelligence & Machine Learning) at REVA University. Building a foundation in programming and data analysis, with hands-on experience building arena-competition robots and contributing to student team projects.',
  interestsIntro:
    'Focused on space technology, geospatial applications, cybersecurity, and practical engineering.',
  researchInterest:
    'Research interest in ionospheric scintillation and satellite technology; technical interests include space weather, Earth observation, remote sensing, embedded systems, robotics, and cybersecurity.',
};

export const EDUCATION = {
  institution: 'REVA University, Bengaluru',
  degree: 'B.Tech, Computer Science and Engineering (Artificial Intelligence & Machine Learning)',
  period: '2025 – 2029',
  status: 'Currently pursuing · Second-year undergraduate',
};

export const HIGHLIGHTS_STRIP = [
  {
    value: '2025–2029',
    label: 'B.Tech CSE (AI & ML)',
    detail: 'REVA University, Bengaluru',
  },
  {
    value: '1st / 2nd',
    label: 'CanSat Payload Standing',
    detail: '1st in Branch · 2nd Overall',
  },
  {
    value: '6',
    label: 'Engineering Projects',
    detail: 'Space, Geospatial, Robotics, AI & Web',
  },
  {
    value: '9',
    label: 'Technical Certifications',
    detail: 'IBM, Cybrary, FDP & Lydnow',
  },
];

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'programming',
    index: '01',
    title: 'Programming',
    focus: 'Core languages & microcontroller firmware',
    items: ['Python', 'C', 'Java', 'C++ (Arduino)', 'HTML', 'JavaScript (project exposure)'],
  },
  {
    id: 'ai-data',
    index: '02',
    title: 'AI & Data Analysis',
    focus: 'Analytical pipelines & retrieval workflows',
    items: [
      'Data analysis',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'RAG concepts',
      'OCR / multilingual AI workflow concepts',
    ],
  },
  {
    id: 'geospatial-space',
    index: '03',
    title: 'Geospatial & Space',
    focus: 'Earth observation & space-weather datasets',
    items: [
      'Remote sensing',
      'Satellite imagery analysis',
      'Google Earth Engine (project exposure)',
      'NDVI / water mapping concepts',
      'Spaceweather data',
    ],
  },
  {
    id: 'embedded-tools',
    index: '04',
    title: 'Embedded & Tools',
    focus: 'Flight telemetry hardware & version control',
    items: [
      'Raspberry Pi Pico W',
      'Arduino',
      'BMP280',
      'MPU6050',
      'GPS',
      'LoRa',
      'SD-card logging',
      'Git / GitHub',
    ],
  },
  {
    id: 'web-backend',
    index: '05',
    title: 'Web & Backend',
    focus: 'Full-stack interfaces & team project tooling',
    items: [
      'React.js',
      'Vite',
      'Tailwind CSS',
      'FastAPI',
      'Supabase / PostgreSQL',
      'Firebase Authentication (team project exposure)',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'geore',
    index: '01',
    title: 'GEORE — Natural-Language Remote Sensing Analysis',
    subtitle: 'Plain-language Earth observation and geospatial reporting workflow',
    context: 'Team project',
    role: 'Contributor · Geospatial & AI Workflows',
    categories: ['space', 'ai-web'],
    featured: true,
    visualType: 'geore',
    summary:
      'Contributed to a tool that lets users query satellite imagery in plain language or upload their own images. The workflow retrieves imagery through Google Earth Engine, analyses land, crop, vegetation, flood and waterlogging conditions, and presents structured findings with confidence indicators, heatmaps, charts, map overlays and PDF export.',
    highlights: [
      'Natural-language querying paired with user-uploaded imagery pipelines',
      'Google Earth Engine retrieval for land, crop, vegetation, flood, and waterlogging diagnostics',
      'Structured analytical output combining confidence indicators, heatmaps, charts, map overlays, and PDF export',
    ],
    tech: ['Python / AI workflows', 'Google Earth Engine', 'Satellite imagery', 'Geospatial visualisation'],
  },
  {
    id: 'geo-radiation',
    index: '02',
    title: 'Energetic Particle Radiation Forecasting for GEO Satellites',
    subtitle: 'Multi-horizon space-weather warning model using 2013–2024 observations',
    context: 'Bharatiya Antariksh Hackathon 2026 · Team project',
    role: 'Contributor · Space-Weather Time-Series Modeling',
    categories: ['space'],
    featured: true,
    visualType: 'radiation',
    summary:
      'Worked on a space-weather forecasting problem for geostationary satellites using 2013–2024 multi-source observations, including GOES electron flux, Wind/OMNI solar-wind data and Kp/Dst indices. The team explored forecasts at 30–45 minute, 6-hour and 12-hour horizons, accounting for L1-to-Earth propagation delay and evaluating warning performance with Probability of Detection and False Alarm Ratio.',
    highlights: [
      'Multi-source 2013–2024 telemetry: GOES electron flux, Wind/OMNI solar-wind, and Kp/Dst geomagnetic indices',
      'Forecasting across 30–45 minute, 6-hour, and 12-hour horizons with L1-to-Earth propagation delay alignment',
      'Warning evaluation benchmarked using Probability of Detection (POD) and False Alarm Ratio (FAR)',
    ],
    tech: ['Python', 'CatBoost', 'XGBoost', 'LSTM / Transformer (team modelstack)', 'Time-series data processing'],
  },
  {
    id: 'cansat',
    index: '03',
    title: 'CanSat Live Telemetry System',
    subtitle: 'Atmospheric research payload with LoRa telemetry and live flight dashboard',
    context: 'Team project · 1st in Branch & 2nd Overall at REVA University',
    role: 'Hardware & Telemetry Co-Builder',
    categories: ['robotics', 'space'],
    visualType: 'cansat',
    summary:
      'Helped build a compact atmospheric research payload using Raspberry Pi Pico W. Integrated environmental and motion sensors, GPS tracking, LoRa telemetry, onboard SD-card logging and a wireless live dashboard for monitoring flight data. Team secured 1st place in the branch and 2nd place overall at REVA University.',
    highlights: [
      'Raspberry Pi Pico W flight computer integrating BMP280 barometric and MPU6050 inertial sensors',
      'Dual persistence via real-time LoRa wireless telemetry and onboard SD-card flight logging',
      'Secured 1st place in the branch and 2nd place overall at REVA University',
    ],
    tech: ['Raspberry Pi Pico W', 'BMP280', 'MPU6050', 'GPS', 'LoRa', 'SD card', 'Telemetry dashboard'],
  },
  {
    id: 'sarathi-ai',
    index: '04',
    title: 'Sarathi AI — Government Scheme Companion',
    subtitle: 'Multilingual retrieval-augmented citizen guidance platform concept',
    context: 'DECODE SIH 2026 · Team project',
    role: 'Collaborator · Full-Stack & AI Architecture',
    categories: ['ai-web'],
    visualType: 'sarathi',
    summary:
      'Collaborated on a multilingual AI platform concept to help citizens discover relevant government schemes, understand eligibility and documentation requirements, validate documents, and navigate application steps. Proposed capabilities included retrieval-augmented answers, an application-readiness score, and voice and chat support.',
    highlights: [
      'Multilingual discovery workflow explaining scheme eligibility and required documentation',
      'Proposed retrieval-augmented answers backed by ChromaDB and Gemini API with OCR document validation',
      'Application-readiness scoring concept paired with voice and chat interaction',
    ],
    tech: [
      'React.js',
      'Vite',
      'Tailwind CSS',
      'FastAPI',
      'Python',
      'Supabase / PostgreSQL',
      'Firebase Auth',
      'Gemini API',
      'ChromaDB',
      'OCR',
    ],
  },
  {
    id: 'arena-robotics',
    index: '05',
    title: 'Arena Robotics Competition — IIT Bombay Techfest 2018',
    subtitle: 'Remote-controlled arena navigation robot and electromechanical build',
    context: 'Team project',
    role: 'Robot Design & Embedded Control',
    categories: ['robotics'],
    visualType: 'arena',
    summary:
      'Designed and developed a remote-controlled robot for arena navigation, contributing to chassis design, sensor and motor integration, Arduino-based control, testing and mechanical troubleshooting.',
    highlights: [
      'Custom arena chassis layout engineered for stability and maneuverability',
      'Sensor and motor driver integration controlled via Arduino firmware',
      'Iterative bench testing and mechanical troubleshooting under competition constraints',
    ],
    tech: ['Arduino', 'Sensors', 'Motors', 'Mechanical design', 'Robotics'],
  },
  {
    id: 'duewise',
    index: '06',
    title: 'DueWise',
    subtitle: 'Academic productivity and AI-powered study planning for university students',
    context: 'Personal project',
    role: 'Full-Stack Developer',
    categories: ['ai-web'],
    visualType: 'duewise',
    summary:
      'DueWise is a full-stack academic productivity web app built for university students to track assignment deadlines, balance weekly study workloads, and monitor semester progress. It combines a priority-driven dashboard, interactive calendar, workload analytics, and deadline reminders with a Gemini-powered AI study coach that recommends what to tackle first and generates actionable study blocks—backed by React, TypeScript, Tailwind CSS, Express, and Supabase authentication with row-level security.',
    highlights: [
      'Priority-driven dashboard, interactive calendar, workload analytics, and deadline reminders for semester planning',
      'Gemini-powered study coach recommends what to tackle first and generates actionable study blocks',
      'Full-stack implementation using Supabase authentication and row-level security',
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Express', 'Supabase', 'Gemini AI'],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'fdp-cyber',
    title: '5-Day Hybrid Faculty Development Programme: Advanced Cybersecurity for Academia and Industry',
    issuer: 'FDP Programme',
    dateOrStatus: 'August 2026',
    domain: 'Cybersecurity',
    details:
      'Topics included ethical hacking, vulnerability assessment, network security, Wireshark, digital forensics, and incident response.',
  },
  {
    id: 'ibm-python-ds',
    title: 'Python for Data Science',
    issuer: 'IBM',
    dateOrStatus: 'April 2026',
    domain: 'Data & AI',
  },
  {
    id: 'ibm-dataviz',
    title: 'Data Visualization Using Python',
    issuer: 'IBM',
    dateOrStatus: 'April 2026',
    domain: 'Data & AI',
  },
  {
    id: 'cybrary-cyber',
    title: 'Introduction to IT & Cybersecurity; Computer Forensics File Formats',
    issuer: 'Cybrary',
    dateOrStatus: 'Course completion',
    domain: 'Cybersecurity',
  },
  {
    id: 'lydnow-foundation',
    title: 'Robotics Foundation Module - 7-Day Training',
    issuer: 'Lydnow Robotics',
    dateOrStatus: 'Course completion',
    domain: 'Robotics',
  },
  {
    id: 'lydnow-robofunda',
    title: 'Robofunda - Robotics, Automation & Electronics Training',
    issuer: 'Lydnow Robotics',
    dateOrStatus: 'Course completion',
    domain: 'Robotics',
  },
  {
    id: 'lydnow-robopro',
    title: 'Robopro - Robotics Electronics & Mechanical Design Training',
    issuer: 'Lydnow Robotics',
    dateOrStatus: 'Course completion',
    domain: 'Robotics',
  },
  {
    id: 'lydnow-robotize',
    title: 'Robotize - Arduino Programming & Autonomous Robotics',
    issuer: 'Lydnow Robotics',
    dateOrStatus: 'Course completion',
    domain: 'Robotics',
  },
  {
    id: 'lydnow-roboreveal',
    title: 'RoboReveal - Robotics Electronics, Mechanics & Microcontroller Programming',
    issuer: 'Lydnow Robotics',
    dateOrStatus: 'Course completion',
    domain: 'Robotics',
  },
];
