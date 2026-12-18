export interface NavItem {
  id: string;
  index: string;
  label: string;
}

export interface TimelineMilestone {
  id: string;
  year: string;
  period: string;
  organization: string;
  role: string;
  summary: string;
  highlights: string[];
  accent: 'gold' | 'blue' | 'platinum';
  status: 'Active' | 'Completed';
}

export interface ExperienceArea {
  id: string;
  code: string;
  title: string;
  category: 'Vision & Industry' | 'Optimization & Ops' | 'Language & Talent' | 'Spatial & Mobility';
  summary: string;
  focus: string[];
  roleNote: string;
}

export interface Venture {
  id: string;
  index: string;
  name: string;
  role: string;
  tagline: string;
  description: string;
  focusAreas: string[];
  website: string;
  accent: 'gold' | 'blue';
  monogram: string;
}

export interface ExpertiseDomain {
  id: string;
  code: string;
  label: string;
  shortLabel: string;
  cluster: 'Intelligence' | 'Engineering' | 'Transformation';
  description: string;
  connectedTo: string[];
  position: [number, number, number];
}

export interface VaultProject {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: 'Computer Vision' | 'Automation & LLM' | 'Predictive AI' | 'Spatial Systems';
  origin: string;
  problemStatement: string;
  technologyStack: string[];
  documentedContribution: string;
  accent: 'gold' | 'blue' | 'platinum';
  blueprintVariant:
    | 'vision'
    | 'defect'
    | 'energy'
    | 'triage'
    | 'fraud'
    | 'disruption'
    | 'resume'
    | 'drone'
    | 'ar';
}

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  period: string;
  details: string;
  index: string;
}

export interface CertificationEntry {
  id: string;
  issuer: string;
  title: string;
  type: string;
  status: string;
  index: string;
}

export const PROFILE = {
  fullName: 'AVINASHRAJ SELVAM',
  firstName: 'AVINASHRAJ',
  lastName: 'SELVAM',
  identityLine: 'FOUNDER. AI ENGINEER. TECHNOLOGY ARCHITECT.',
  coreStatement: 'THE ARCHITECT OF INTELLIGENT SYSTEMS.',
  heroHeadlineLine1: 'BUILDING INTELLIGENCE.',
  heroHeadlineLine2: 'ENGINEERING THE FUTURE.',
  heroSubheading:
    'I build AI-powered solutions, intelligent systems and digital experiences that transform how businesses operate, learn and grow.',
  location: 'Kanchipuram, Tamil Nadu, India',
  email: 'avinashselvam0707@gmail.com',
  phone: '9445370088',
  phoneHref: '+919445370088',
  linkedin: 'https://www.linkedin.com/in/avinashraj-selvam-5b9870292/',
  portraitPath: '/images/avinashraj-portrait.jpg',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', index: '01', label: 'HOME' },
  { id: 'about', index: '02', label: 'ABOUT' },
  { id: 'journey', index: '03', label: 'JOURNEY' },
  { id: 'experience', index: '04', label: 'EXPERIENCE' },
  { id: 'ventures', index: '05', label: 'VENTURES' },
  { id: 'expertise', index: '06', label: 'EXPERTISE' },
  { id: 'projects', index: '07', label: 'PROJECTS' },
  { id: 'education', index: '08', label: 'EDUCATION' },
  { id: 'contact', index: '09', label: 'CONTACT' },
];

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: 'dark-pixels',
    year: '2023',
    period: '2023',
    organization: 'DARK PIXELS',
    role: 'Intern',
    summary:
      'Early hands-on internship exposure building discipline in structured technical execution and collaborative project environments.',
    highlights: ['Internship experience', 'Foundational industry exposure', 'Collaborative execution'],
    accent: 'platinum',
    status: 'Completed',
  },
  {
    id: 'here-and-now-ai',
    year: '2025',
    period: 'July 2025 – August 2025',
    organization: 'HERE AND NOW AI',
    role: 'AI Intern',
    summary:
      'Applied artificial intelligence internship contributing across multi-domain AI prototypes, workflow automation, prompt engineering, Python debugging, documentation, and interface design.',
    highlights: [
      'Nine applied AI project areas',
      'n8n workflow automation & Google AI Studio',
      'Python debugging, LLM prompting & UI/UX design',
    ],
    accent: 'blue',
    status: 'Completed',
  },
  {
    id: 'zentavix',
    year: '2025',
    period: 'December 2025 – Present',
    organization: 'ZENTAVIX PRIVATE LIMITED',
    role: 'Founder',
    summary:
      'Leading a technology venture dedicated to engineering AI-powered software, intelligent agents, LLM applications, workflow automation, and digital transformation strategies.',
    highlights: [
      'AI-powered software & intelligent agents',
      'LLM applications & workflow automation',
      'Product strategy & business development',
    ],
    accent: 'gold',
    status: 'Active',
  },
  {
    id: 'tech-spark',
    year: '2025',
    period: 'December 2025 – Present',
    organization: 'TECH SPARK ACADEMY',
    role: 'Co-Founder',
    summary:
      'Co-building an industry-oriented learning initiative focused on practical AI education, programming, data science, workshops, and direct student mentorship.',
    highlights: [
      'Practical AI & programming programs',
      'Student mentorship & technical workshops',
      'Industry-oriented learning pathways',
    ],
    accent: 'blue',
    status: 'Active',
  },
];

export const EXPERIENCE_AREAS: ExperienceArea[] = [
  {
    id: 'exp-image',
    code: 'HN-01',
    title: 'AI Image Processing',
    category: 'Vision & Industry',
    summary:
      'Exploration of automated visual preprocessing, feature enhancement, and image interpretation workflows tailored for downstream AI tasks.',
    focus: ['Visual pipeline design', 'Python processing', 'Documentation'],
    roleNote: 'Documented AI internship project area',
  },
  {
    id: 'exp-defect',
    code: 'HN-02',
    title: 'Real-Time Manufacturing Defect Detection',
    category: 'Vision & Industry',
    summary:
      'Project work investigating visual inspection concepts to identify surface anomalies and production irregularities across manufacturing lines.',
    focus: ['Inspection workflows', 'Anomaly framing', 'UI/UX review'],
    roleNote: 'Documented AI internship project area',
  },
  {
    id: 'exp-energy',
    code: 'HN-03',
    title: 'AI Energy Optimization',
    category: 'Optimization & Ops',
    summary:
      'Applied concept design centered on analyzing consumption patterns and surfacing actionable opportunities to reduce operational energy waste.',
    focus: ['Pattern analysis', 'Optimization logic', 'System documentation'],
    roleNote: 'Documented AI internship project area',
  },
  {
    id: 'exp-triage',
    code: 'HN-04',
    title: 'AI Healthcare Triage Systems',
    category: 'Language & Talent',
    summary:
      'Structured AI workflow concept designed to organize symptom intake and support preliminary prioritization pipelines with clear human oversight.',
    focus: ['LLM prompt engineering', 'Structured intake', 'Decision flow mapping'],
    roleNote: 'Documented AI internship project area',
  },
  {
    id: 'exp-fraud',
    code: 'HN-05',
    title: 'Travel Fraud Detection',
    category: 'Optimization & Ops',
    summary:
      'Analytical project experience examining suspicious booking patterns and anomaly signals relevant to travel risk review processes.',
    focus: ['Signal identification', 'Workflow logic', 'Technical documentation'],
    roleNote: 'Documented AI internship project area',
  },
  {
    id: 'exp-disruption',
    code: 'HN-06',
    title: 'Travel Disruption Prediction',
    category: 'Spatial & Mobility',
    summary:
      'Predictive modeling concept exploring how historical scheduling and operational indicators can flag potential travel delays earlier.',
    focus: ['Scenario modeling', 'Data structuring', 'Interface prototyping'],
    roleNote: 'Documented AI internship project area',
  },
  {
    id: 'exp-resume',
    code: 'HN-07',
    title: 'Automated Resume Screening',
    category: 'Language & Talent',
    summary:
      'AI-assisted recruitment workflow integrating prompt engineering and automation steps to organize candidate profiles against role requirements.',
    focus: ['LLM prompting', 'n8n automation', 'Evaluation criteria'],
    roleNote: 'Documented AI internship project area',
  },
  {
    id: 'exp-drone',
    code: 'HN-08',
    title: 'AI Drone Farm Management',
    category: 'Spatial & Mobility',
    summary:
      'Conceptual agricultural intelligence system combining aerial monitoring imagery workflows with structured crop oversight recommendations.',
    focus: ['Visual telemetry concepts', 'Workflow architecture', 'Project documentation'],
    roleNote: 'Documented AI internship project area',
  },
  {
    id: 'exp-ar',
    code: 'HN-09',
    title: 'AR-Based Workforce Training',
    category: 'Spatial & Mobility',
    summary:
      'Interactive concept design examining augmented reality guided instruction for hands-on workforce onboarding and procedural consistency.',
    focus: ['Guided UI/UX flows', 'Interactive design', 'Training documentation'],
    roleNote: 'Documented AI internship project area',
  },
];

export const ADDITIONAL_PRACTICE = [
  {
    title: 'n8n Workflow Automation',
    detail: 'Designing node-based orchestration connecting AI prompts, inputs, and structured outputs.',
  },
  {
    title: 'Google AI Studio Development',
    detail: 'Rapid application prototyping and prompt iteration using Google AI Studio workflows.',
  },
  {
    title: 'Python Debugging & Optimization',
    detail: 'Tracing logic defects, refining script execution, and maintaining readable Python modules.',
  },
  {
    title: 'LLM Prompt Engineering',
    detail: 'Structuring reliable instruction sets, output schemas, and iterative evaluation prompts.',
  },
  {
    title: 'Project Documentation',
    detail: 'Authoring clear technical specs, architecture notes, and structured internship records.',
  },
  {
    title: 'UI/UX Design',
    detail: 'Shaping intuitive interfaces and clear information hierarchy for AI-powered applications.',
  },
];

export const VENTURES: Venture[] = [
  {
    id: 'zentavix',
    index: 'VENTURE 01',
    name: 'ZENTAVIX PRIVATE LIMITED',
    role: 'Founder',
    tagline: 'Engineering Intelligent Solutions for the Next Generation of Business.',
    description:
      'A technology venture focused on building AI-powered software solutions, autonomous agents, LLM applications, and workflow automation systems that support practical digital transformation for modern organizations.',
    focusAreas: [
      'AI-powered software solutions',
      'AI agents',
      'LLM applications',
      'Workflow automation',
      'Digital transformation',
      'Product strategy',
      'Business development',
    ],
    website: 'https://zentavixpvtltd.com',
    accent: 'gold',
    monogram: 'ZX',
  },
  {
    id: 'tech-spark',
    index: 'VENTURE 02',
    name: 'TECH SPARK ACADEMY',
    role: 'Co-Founder',
    tagline: 'Transforming Learning Through Artificial Intelligence and Technology.',
    description:
      'An education-driven initiative dedicated to bridging foundational computer science and emerging AI practice through structured workshops, mentorship, and hands-on, industry-oriented training.',
    focusAreas: [
      'AI education',
      'Programming',
      'Data Science',
      'Practical learning',
      'Student mentorship',
      'Technical workshops',
      'Industry-oriented training',
    ],
    website: 'https://www.techsparkacademy.in',
    accent: 'blue',
    monogram: 'TS',
  },
];

export const EXPERTISE_DOMAINS: ExpertiseDomain[] = [
  {
    id: 'ai',
    code: 'D-01',
    label: 'Artificial Intelligence',
    shortLabel: 'AI Systems',
    cluster: 'Intelligence',
    description:
      'Designing structured intelligent workflows that connect reasoning models, data pipelines, and real-world operational needs.',
    connectedTo: ['ml', 'genai', 'llm', 'automation'],
    position: [0, 1.85, 0],
  },
  {
    id: 'ml',
    code: 'D-02',
    label: 'Machine Learning',
    shortLabel: 'ML',
    cluster: 'Intelligence',
    description:
      'Applying pattern recognition, classification, and predictive problem framing across visual, tabular, and operational domains.',
    connectedTo: ['ai', 'python', 'datascience'],
    position: [-2.15, 0.9, 0.6],
  },
  {
    id: 'genai',
    code: 'D-03',
    label: 'Generative AI',
    shortLabel: 'GenAI',
    cluster: 'Intelligence',
    description:
      'Prototyping generative experiences and creative problem-solving systems using modern foundation models and structured evaluation.',
    connectedTo: ['ai', 'llm', 'automation', 'transformation'],
    position: [2.1, 1.0, 0.4],
  },
  {
    id: 'llm',
    code: 'D-04',
    label: 'Large Language Models',
    shortLabel: 'LLMs',
    cluster: 'Intelligence',
    description:
      'Prompt engineering, structured output design, agentic workflows, and application integration in Google AI Studio and custom stacks.',
    connectedTo: ['ai', 'genai', 'automation', 'python'],
    position: [1.15, -0.15, 1.55],
  },
  {
    id: 'python',
    code: 'D-05',
    label: 'Python',
    shortLabel: 'Python',
    cluster: 'Engineering',
    description:
      'Core scripting, debugging, optimization, and rapid prototyping language powering AI workflows and data experimentation.',
    connectedTo: ['ml', 'datascience', 'llm', 'fullstack'],
    position: [-1.15, -0.25, 1.5],
  },
  {
    id: 'datascience',
    code: 'D-06',
    label: 'Data Science',
    shortLabel: 'Data Science',
    cluster: 'Engineering',
    description:
      'Academic grounding and applied analytical exploration focused on turning raw records into clear, decision-ready insight.',
    connectedTo: ['ml', 'python', 'cloud', 'transformation'],
    position: [-2.25, -1.1, -0.75],
  },
  {
    id: 'fullstack',
    code: 'D-07',
    label: 'Full Stack Development',
    shortLabel: 'Full Stack',
    cluster: 'Engineering',
    description:
      'Building clean, responsive interfaces and application layers that deliver AI capabilities through intuitive user experiences.',
    connectedTo: ['python', 'cloud', 'automation', 'transformation'],
    position: [0.05, -1.85, 0.2],
  },
  {
    id: 'cloud',
    code: 'D-08',
    label: 'Cloud Technologies',
    shortLabel: 'Cloud',
    cluster: 'Engineering',
    description:
      'Understanding scalable web deployment, static/cloud architectures, and external API integration patterns for modern software.',
    connectedTo: ['fullstack', 'datascience', 'automation'],
    position: [-0.95, 0.45, -1.85],
  },
  {
    id: 'automation',
    code: 'D-09',
    label: 'Workflow Automation',
    shortLabel: 'Automation',
    cluster: 'Transformation',
    description:
      'Streamlining repetitive processes with n8n orchestration, structured triggers, and human-in-the-loop AI operations.',
    connectedTo: ['ai', 'llm', 'genai', 'fullstack', 'transformation'],
    position: [2.15, -1.0, -0.7],
  },
  {
    id: 'transformation',
    code: 'D-10',
    label: 'Digital Transformation',
    shortLabel: 'Transformation',
    cluster: 'Transformation',
    description:
      'Aligning engineering execution, AI adoption, and education strategy to modernize how organizations operate and grow.',
    connectedTo: ['genai', 'automation', 'fullstack', 'datascience'],
    position: [1.1, 0.55, -1.75],
  },
];

export const VAULT_PROJECTS: VaultProject[] = [
  {
    id: 'vault-defect-detection',
    code: 'IV-01',
    title: 'Real-Time Manufacturing Defect Detection',
    subtitle: 'Visual quality inspection architecture concept',
    category: 'Computer Vision',
    origin: 'Here and Now AI — AI Internship (Jul–Aug 2025)',
    problemStatement:
      'Manual inspection on fast-moving production lines introduces inconsistency and delays when identifying subtle visual anomalies.',
    technologyStack: ['Python', 'AI Image Processing', 'Computer Vision Concepts', 'UI/UX Design'],
    documentedContribution:
      'Contributed to concept framing, visual pipeline documentation, Python debugging, and inspection interface planning during the AI internship.',
    accent: 'gold',
    blueprintVariant: 'defect',
  },
  {
    id: 'vault-image-processing',
    code: 'IV-02',
    title: 'AI Image Processing Pipeline',
    subtitle: 'Automated visual preprocessing & analysis workflow',
    category: 'Computer Vision',
    origin: 'Here and Now AI — AI Internship (Jul–Aug 2025)',
    problemStatement:
      'Raw imagery captured across real-world conditions often lacks uniform clarity, contrast, and structural framing required for reliable AI analysis.',
    technologyStack: ['Python', 'AI Image Processing', 'Technical Documentation'],
    documentedContribution:
      'Supported structured image processing workflows, debugging scripts, and documenting reproducible processing steps.',
    accent: 'platinum',
    blueprintVariant: 'vision',
  },
  {
    id: 'vault-healthcare-triage',
    code: 'IV-03',
    title: 'AI Healthcare Triage System',
    subtitle: 'Structured intake & prioritization concept',
    category: 'Automation & LLM',
    origin: 'Here and Now AI — AI Internship (Jul–Aug 2025)',
    problemStatement:
      'Frontline intake workflows face high informational load when sorting patient symptom narratives into clear urgency tiers.',
    technologyStack: ['LLM Prompt Engineering', 'Google AI Studio', 'Workflow Design', 'UI/UX Design'],
    documentedContribution:
      'Assisted with structured prompt engineering, conversational intake flow mapping, and clear technical documentation emphasizing human oversight.',
    accent: 'blue',
    blueprintVariant: 'triage',
  },
  {
    id: 'vault-resume-screening',
    code: 'IV-04',
    title: 'Automated Resume Screening',
    subtitle: 'Workflow-orchestrated candidate evaluation aid',
    category: 'Automation & LLM',
    origin: 'Here and Now AI — AI Internship (Jul–Aug 2025)',
    problemStatement:
      'Manually reviewing high volumes of unstructured resumes slows initial shortlisting and creates inconsistent role alignment.',
    technologyStack: ['n8n', 'LLM Prompt Engineering', 'Google AI Studio', 'Python'],
    documentedContribution:
      'Worked on prompt structure, automated workflow connections with n8n, and documentation for transparent candidate-review pipelines.',
    accent: 'gold',
    blueprintVariant: 'resume',
  },
  {
    id: 'vault-energy-optimization',
    code: 'IV-05',
    title: 'AI Energy Optimization',
    subtitle: 'Operational consumption analysis framework',
    category: 'Predictive AI',
    origin: 'Here and Now AI — AI Internship (Jul–Aug 2025)',
    problemStatement:
      'Facilities frequently operate with limited visibility into recurring usage patterns that drive avoidable energy consumption.',
    technologyStack: ['Python', 'Data Science Concepts', 'AI Workflow Design'],
    documentedContribution:
      'Explored analytical framing, optimization workflow structuring, and clear reporting documentation as part of the internship portfolio.',
    accent: 'platinum',
    blueprintVariant: 'energy',
  },
  {
    id: 'vault-travel-fraud',
    code: 'IV-06',
    title: 'Travel Fraud Detection',
    subtitle: 'Anomaly signal review concept',
    category: 'Predictive AI',
    origin: 'Here and Now AI — AI Internship (Jul–Aug 2025)',
    problemStatement:
      'Digital booking environments expose operators to irregular transaction patterns that require rapid anomaly identification.',
    technologyStack: ['Python', 'Machine Learning Concepts', 'Documentation'],
    documentedContribution:
      'Participated in structuring risk-signal concepts, reviewing Python logic, and documenting detection workflow stages.',
    accent: 'blue',
    blueprintVariant: 'fraud',
  },
  {
    id: 'vault-travel-disruption',
    code: 'IV-07',
    title: 'Travel Disruption Prediction',
    subtitle: 'Schedule delay anticipation framework',
    category: 'Predictive AI',
    origin: 'Here and Now AI — AI Internship (Jul–Aug 2025)',
    problemStatement:
      'Unexpected itinerary disruptions affect traveler confidence when operational warnings arrive too late for proactive replanning.',
    technologyStack: ['Python', 'Predictive Analytics', 'UI/UX Design'],
    documentedContribution:
      'Contributed to conceptualizing predictive workflow inputs, alert presentation layouts, and structured project documentation.',
    accent: 'gold',
    blueprintVariant: 'disruption',
  },
  {
    id: 'vault-drone-farm',
    code: 'IV-08',
    title: 'AI Drone Farm Management',
    subtitle: 'Aerial agricultural oversight concept',
    category: 'Spatial Systems',
    origin: 'Here and Now AI — AI Internship (Jul–Aug 2025)',
    problemStatement:
      'Monitoring large agricultural fields manually consumes substantial time and limits timely observation of localized crop conditions.',
    technologyStack: ['AI Image Processing', 'Workflow Architecture', 'Documentation'],
    documentedContribution:
      'Supported architecture documentation connecting aerial capture concepts with structured visual inspection workflows.',
    accent: 'platinum',
    blueprintVariant: 'drone',
  },
  {
    id: 'vault-ar-training',
    code: 'IV-09',
    title: 'AR-Based Workforce Training',
    subtitle: 'Guided spatial onboarding concept',
    category: 'Spatial Systems',
    origin: 'Here and Now AI — AI Internship (Jul–Aug 2025)',
    problemStatement:
      'Complex procedural training often struggles to bridge static manuals with hands-on real-world execution.',
    technologyStack: ['UI/UX Design', 'AR Concept Design', 'Project Documentation'],
    documentedContribution:
      'Contributed to interaction flow design, visual documentation, and structured learner-guidance concepts.',
    accent: 'blue',
    blueprintVariant: 'ar',
  },
];

export const EDUCATION_ENTRIES: EducationEntry[] = [
  {
    id: 'jit',
    index: 'EDU-01',
    institution: 'Jeppiaar Institute of Technology',
    degree: 'B.Tech — Artificial Intelligence and Data Science',
    period: 'September 2023 – May 2027',
    details:
      'Undergraduate engineering degree building rigorous foundations in artificial intelligence, data science, algorithms, programming, and applied computational systems.',
  },
  {
    id: 'bharathidaasan-hsc',
    index: 'EDU-02',
    institution: 'Bharathidaasan Matric Higher Secondary School',
    degree: 'HSC — Computer Science',
    period: '2021 – 2023',
    details:
      'Higher secondary concentration in Computer Science, strengthening analytical reasoning and foundational computing principles.',
  },
  {
    id: 'bharathidaasan-sslc',
    index: 'EDU-03',
    institution: 'Bharathidaasan Matric Higher Secondary School',
    degree: 'SSLC — Computer Science',
    period: '2020 – 2021',
    details: 'Secondary school foundation with Computer Science coursework.',
  },
];

export const CERTIFICATION_ENTRIES: CertificationEntry[] = [
  {
    id: 'deloitte-au',
    index: 'CRED-01',
    issuer: 'Deloitte Australia',
    title: 'Data Analytics Job Simulation',
    type: 'Job Simulation',
    status: 'Record listed · Certificate asset pending upload',
  },
  {
    id: 'tata-viz',
    index: 'CRED-02',
    issuer: 'Tata',
    title: 'Data Visualisation: Empowering Business with Effective Insights',
    type: 'Job Simulation',
    status: 'Record listed · Certificate asset pending upload',
  },
  {
    id: 'ai-for-techies',
    index: 'CRED-03',
    issuer: 'AI for Techies',
    title: 'AI for Techies Program',
    type: 'Certification / Workshop Record',
    status: 'Record listed · Certificate asset pending upload',
  },
];
