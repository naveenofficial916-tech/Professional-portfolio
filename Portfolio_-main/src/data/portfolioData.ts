import type { Project, Experience, Certification, SkillCategory, Education } from '../types';

export const projects: Project[] = [
  {
    id: 'legacy-code',
    number: '01',
    title: 'Legacy Code System',
    date: 'September 2026 · Remote',
    category: 'Data Engineering · Cloud',
    description: 'Developed a legacy-code restructuring solution using Databricks, PySpark, and PostgreSQL, focused on reducing the cost and effort involved in modifying traditional code structures.',
    fullDescription: 'A data engineering project focused on modernizing legacy code infrastructure using cloud-based big data tools. The solution analyzes, restructures, and migrates legacy code to a more maintainable and cost-efficient architecture.',
    technologies: ['Databricks', 'PySpark', 'PostgreSQL', 'Python', 'Data Processing'],
    image: '/projects/legacy-code-modernization.webp',
    featured: true,
    objective: 'To develop a scalable solution for restructuring and modernizing legacy code systems using cloud data platforms, reducing maintenance cost and technical debt.',
    approach: 'Leveraged Databricks and PySpark to build ETL pipelines that parse, analyze, and restructure legacy code. PostgreSQL was used for storing processed data. Focused on automating the identification of outdated patterns and suggesting modern equivalents.',
    role: 'Data Engineer — built the PySpark processing pipeline, designed the data schema, and integrated with Databricks cloud infrastructure.',
    keyFeatures: [
      'PySpark-based code parsing and transformation pipeline',
      'Databricks cloud integration for scalable processing',
      'PostgreSQL storage for structured analysis results',
      'Automated legacy pattern identification',
      'Cost-reduction-focused restructuring approach',
    ],
    results: [
      'Successfully processed and restructured legacy codebase samples',
      'Pipeline reduced manual modernization effort significantly',
      'Cloud-native approach enabled scalable analysis',
    ],
    github: 'https://github.com/naveenofficial916-tech',
  },
  {
    id: 'attack-path-campus',
    number: '02',
    title: 'Attack Path Prediction for Network Campus',
    date: '2026',
    category: 'Cybersecurity · AI · Graph Analytics',
    description: 'Built an intelligent attack path prediction system for campus networks that models network topology, vulnerabilities, and lateral movement routes to identify high-risk intrusion paths and prioritize proactive defenses.',
    fullDescription: 'A cybersecurity analytics and machine learning system designed to map campus network infrastructure as an attack graph, predict likely multi-step adversary traversal paths across subnets and endpoints, and recommend targeted remediation steps before exploitation.',
    technologies: ['Python', 'Machine Learning', 'Graph Analytics', 'Cybersecurity', 'Network Security'],
    image: '/projects/attack-path-prediction.webp',
    featured: false,
    objective: 'To proactively identify and predict potential multi-hop cyber attack paths across a campus network topology, enabling security teams to remediate critical choke points before breaches occur.',
    approach: 'Modeled campus hosts, routers, firewalls, and vulnerability exposures as a weighted directed attack graph, applying graph traversal and predictive risk-scoring algorithms to rank the most probable attack chains from external entry points to critical assets.',
    role: 'AI & Security Developer — designed the attack-graph modeling pipeline, implemented path prediction and risk scoring, and built the visualization interface.',
    keyFeatures: [
      'Campus network topology and vulnerability attack-graph modeling',
      'Predictive multi-hop lateral movement path ranking',
      'Automated node risk scoring and critical choke-point detection',
      'Visual attack path tracing across campus subnets and servers',
      'Actionable mitigation prioritization for network administrators',
    ],
    results: [
      'Identified high-probability attack chains across simulated campus subnets',
      'Prioritized patch and segmentation actions to disrupt critical attack paths',
      'Provided clear visual topology insights for faster security triage',
    ],
    github: 'https://github.com/naveenofficial916-tech',
  },
  {
    id: 'cattle-disease',
    number: '03',
    title: 'Cattle Diseases Detection System',
    date: 'April 2026',
    category: 'AI · Computer Vision · IoT',
    description: 'Developed an AI-based cattle disease detection concept using computer vision and IoT, focusing on early identification of Foot-and-Mouth Disease (FMD) and Lumpy Skin Disease (LSD).',
    fullDescription: 'An AI and IoT-powered system concept for early detection of cattle diseases. The system uses computer vision to analyze visual symptoms and IoT sensor data to monitor cattle health metrics in real-time.',
    technologies: ['Artificial Intelligence', 'Computer Vision', 'IoT', 'Machine Learning', 'KNN'],
    image: '/projects/cattle-disease-detection.webp',
    featured: false,
    objective: 'To develop an intelligent cattle disease detection system that uses AI and IoT for early identification of Foot-and-Mouth Disease (FMD) and Lumpy Skin Disease (LSD), helping farmers take timely action.',
    approach: 'Combined computer vision models for visual symptom detection with IoT sensor data (temperature, activity) for health monitoring. Applied KNN classification to categorize health risk levels. Designed a dashboard for farmer-friendly monitoring.',
    role: 'AI Developer — designed the detection model architecture, built the KNN classifier, and integrated IoT data streams.',
    keyFeatures: [
      'Computer vision-based visual symptom detection',
      'IoT sensor integration for real-time health monitoring',
      'KNN-based disease classification (FMD, LSD)',
      'Early warning alert system for farmers',
      'Visual health dashboard with risk indicators',
    ],
    results: [
      'Detection model demonstrated accurate classification in test scenarios',
      'IoT integration enabled continuous cattle health monitoring',
      'Early warning system showed potential to significantly reduce disease losses',
    ],
    github: 'https://github.com/naveenofficial916-tech',
  },
  {
    id: 'food-delivery',
    number: '04',
    title: 'UI/UX Based Food Delivery Website',
    date: 'March 2026 · Remote',
    category: 'UI/UX Design · Web Development',
    description: 'Designed and developed a user-friendly food delivery platform interface using Figma, focusing on usability, accessibility, and overall user experience.',
    fullDescription: 'A complete UI/UX design and frontend development project for a food delivery platform. The project followed a user-centered design process — from research and wireframing through to high-fidelity prototyping and implementation.',
    technologies: ['Figma', 'UI/UX Design', 'HTML', 'CSS', 'Website Development'],
    image: '/projects/food-delivery-realistic.webp',
    featured: false,
    objective: 'To design and develop a modern, user-friendly food delivery web application with a seamless ordering experience, intuitive navigation, and visually appealing UI that maximizes user satisfaction.',
    approach: 'Applied a user-centered design process: competitor analysis, user persona mapping, wireframing in Figma, high-fidelity prototyping, and frontend implementation with HTML and CSS. Iterated based on usability testing feedback.',
    role: 'UI/UX Designer and Frontend Developer — led the entire design lifecycle from discovery through implementation.',
    keyFeatures: [
      'Clean, modern UI with strong visual hierarchy',
      'Food category browsing with smart filters',
      'Restaurant listings with ratings and delivery time estimates',
      'Smooth cart and checkout flow',
      'Fully responsive across desktop, tablet, and mobile',
      'Consistent design system with reusable components',
    ],
    results: [
      'Prototype received positive usability feedback',
      'Responsive design adapts seamlessly across screen sizes',
      'Information architecture reduces decision friction for users',
    ],
    github: 'https://github.com/naveenofficial916-tech',
  },
];

export const experiences: Experience[] = [
  {
    id: 'mr-groups',
    role: 'AI & Analytics Industry Session',
    company: 'MR Groups and Company',
    location: 'Nandanam, Chennai',
    period: 'November 2025',
    description: 'Gained exposure to intelligent data applications and cloud-based workflows and explored practical use cases of data platforms in real-world scenarios.',
    type: 'Industry Exposure',
  },
];

export const leadership = {
  role: 'NSS Candidate',
  description: 'Developed discipline, teamwork, communication, and leadership skills through NSS activities and social service programs.',
};

export const certifications: Certification[] = [
  { id: 'goethe',      name: 'Goethe A1 Certificate',               issuer: 'Goethe Institut — German' },
  { id: 'tata',        name: 'Data Visualization',                   issuer: 'TATA Forage' },
  { id: 'hp-life',     name: 'Data Science & Analytics',             issuer: 'HP LIFE' },
  { id: 'google',      name: 'Google Cloud Data Transformation',      issuer: 'Google Cloud' },
  { id: 'aws',               name: 'AWS Cloud Practitioner',                                   issuer: 'Amazon Web Services' },
  { id: 'cognos',      name: 'Cognos Analytics',                     issuer: 'IBM' },
  { id: 'brandblitz',        name: 'Brand Blitz',                                              issuer: 'St. Joseph' },
  { id: 'behindthebug',      name: 'Behind the Bug',                                           issuer: 'Chennai Institute of Technology' },
  { id: 'typewriting-senior',name: 'Typewriting English — Senior Grade (45 WPM, Distinction)',  issuer: 'Department of Technical Education, Tamil Nadu' },
  { id: 'typewriting-junior',name: 'Typewriting English — Junior Grade (30 WPM, Distinction)',  issuer: 'Department of Technical Education, Tamil Nadu' },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    name: 'Programming',
    skills: ['Python', 'HTML', 'CSS', 'SQL', 'PySpark', 'Databricks'],
  },
  {
    id: 'data-ai',
    name: 'Data & AI',
    skills: ['Data Analysis', 'Data Visualization', 'Machine Learning', 'KNN Algorithm', 'Data Processing', 'Computer Vision'],
  },
  {
    id: 'tools',
    name: 'Tools & Platforms',
    skills: ['Microsoft Excel', 'Power BI', 'AWS', 'Google Cloud', 'Figma', 'Git & GitHub'],
  },
  {
    id: 'design',
    name: 'Design & Development',
    skills: ['UI/UX Design', 'Website Development', 'Prompt Engineering', 'Cloud Fundamentals', 'Wireframing', 'Prototyping'],
  },
];

export const education: Education[] = [
  {
    institution: 'SRM Valliammai Engineering College',
    degree: 'B.Tech — Artificial Intelligence and Data Science',
    detail: 'CGPA: 7.58 · Till 6th Semester',
    year: '2022 – Present',
    badge: 'COLLEGE',
  },
  {
    institution: 'MLM Mammallan Matric Higher Secondary School',
    degree: 'Class XII',
    detail: '86%',
    year: '2022',
    badge: '12TH',
  },
  {
    institution: 'MLM Mammallan Matric Higher Secondary School',
    degree: 'Class X',
    detail: '79%',
    year: '2020',
    badge: '10TH',
  },
];
