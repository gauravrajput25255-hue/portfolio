// Single source of truth for all portfolio content.
// All data below is taken directly from Gaurav Chauhan's CV — nothing is fabricated.

export const profile = {
  name: 'Gaurav Chauhan',
  title: 'Junior Business Intelligence Developer',
  supporting:
    'Turning complex data into actionable insights through intelligent dashboards, advanced analytics, and data-driven solutions.',
  intro:
    'I design enterprise Power BI solutions that turn complex operational datasets — from maritime fleets to emissions and executive KPIs — into clear, decision-ready insight.',
  summary:
    'Business Intelligence Developer with experience building enterprise Power BI dashboards for maritime operations, fleet emissions, and executive KPI reporting. Skilled in Power BI, DAX, Power Query, SQL Server, data modeling, and dashboard optimization. Experienced in transforming complex operational datasets into actionable business insights.',
  phone: '+91 9588359371',
  phoneHref: 'tel:+919588359371',
  email: 'gauravrajput25255@gmail.com',
  linkedin: 'https://linkedin.com/in/gaurav-chauhan2004/',
  github: 'https://github.com/Gaurav8683',
  resume: '/Gaurav_Chauhan_Resume.pdf',
}

export const focusAreas = [
  {
    icon: 'BarChart3',
    title: 'Business Intelligence Development',
    text: 'Building interactive, enterprise-grade Power BI dashboards using DAX, SQL and Power Query that give stakeholders a single source of truth.',
  },
  {
    icon: 'Database',
    title: 'Data Modeling & Optimization',
    text: 'Designing optimized star schema and semantic models, then tuning DAX and relationships to keep reports fast and reliable at scale.',
  },
  {
    icon: 'LayoutDashboard',
    title: 'Enterprise Dashboard Development',
    text: 'Delivering executive scorecards, drill-through analysis and automated reporting pipelines that stakeholders can trust and act on.',
  },
  {
    icon: 'Ship',
    title: 'Maritime & Environmental Analytics',
    text: 'Translating vessel performance, fuel, voyage and emissions data (AER, EEOI, CII) into clear operational and sustainability insight.',
  },
]

export const skillGroups = [
  {
    icon: 'BarChart3',
    label: 'BI Tools',
    accent: 'accent',
    skills: ['Power BI', 'DAX', 'Power Query', 'SQL Server', 'Data Modeling', 'Microsoft Excel'],
  },
  {
    icon: 'Code2',
    label: 'Programming',
    accent: 'teal',
    skills: ['Python', 'C++', 'Java'],
  },
  {
    icon: 'Library',
    label: 'Libraries',
    accent: 'accent',
    skills: ['Pandas', 'NumPy', 'Matplotlib'],
  },
  {
    icon: 'Database',
    label: 'Databases',
    accent: 'teal',
    skills: ['SQL Server', 'MongoDB'],
  },
  {
    icon: 'Wrench',
    label: 'Tools',
    accent: 'accent',
    skills: ['Git', 'VS Code', 'Jupyter Notebook'],
  },
]

export const experience = {
  company: 'Orion Credence Solutions',
  role: 'Junior BI Developer',
  duration: 'February 2025 – Present',
  responsibilities: [
    'Developed enterprise Power BI dashboards for fleet operations and environmental performance.',
    'Built interactive dashboards using Power BI, DAX, SQL and Power Query.',
    'Designed optimized star schema data models and semantic models.',
    'Created advanced DAX measures, calculated tables and KPIs.',
    'Integrated SQL Server data sources and automated reporting pipelines.',
    'Collaborated with stakeholders to gather requirements and deliver business intelligence solutions.',
    'Improved dashboard performance through optimized DAX and data modeling.',
  ],
}

export type Project = {
  id: string
  name: string
  tagline: string
  description: string
  tags: string[]
  features: string[]
  mockup: 'operational' | 'emission' | 'kpi'
}

export const projects: Project[] = [
  {
    id: 'operational-performance',
    name: 'Operational Performance Dashboard',
    tagline: 'Fleet-wide vessel performance monitoring',
    description:
      'Designed a fleet-wide operational monitoring dashboard for vessel performance, giving operations teams a unified view of how every vessel performs across voyages.',
    tags: ['Power BI', 'DAX', 'SQL', 'Power Query', 'Data Modeling'],
    features: [
      'Developed KPIs for voyage distance',
      'Fuel consumption monitoring',
      'Vessel speed analysis',
      'Fleet utilization',
      'CO₂ emissions monitoring',
      'Drill-through pages',
      'Dynamic filtering',
      'Responsive navigation',
      'Vessel profile pages with operational insights using advanced DAX',
    ],
    mockup: 'operational',
  },
  {
    id: 'fleet-emission-tracker',
    name: 'Fleet Emission Tracker Dashboard',
    tagline: 'Environmental analytics & sustainability reporting',
    description:
      'Developed an environmental analytics dashboard for fleet emissions, turning regulatory emission metrics into clear, vessel-level sustainability insight.',
    tags: ['Power BI', 'SQL', 'DAX', 'Environmental Analytics'],
    features: [
      'AER calculations',
      'EEOI calculations',
      'CII calculations',
      'CO₂ intensity calculations',
      'Vessel-wise environmental scorecards',
      'Emission trend analysis',
      'Automated sustainability reporting using Power BI and SQL',
    ],
    mockup: 'emission',
  },
  {
    id: 'kpi-performance',
    name: 'KPI Performance Dashboard',
    tagline: 'Executive business performance monitoring',
    description:
      'Developed executive KPI dashboards for business performance monitoring, helping leadership track performance against targets at a glance.',
    tags: ['Power BI', 'DAX', 'Data Modeling'],
    features: [
      'Executive performance scorecards',
      'Conditional formatting',
      'Interactive drill-downs',
      'Dynamic DAX measures',
      'Performance tracking',
      'Trend analysis',
    ],
    mockup: 'kpi',
  },
]

export const education = {
  institution: 'Dronacharya College of Engineering',
  degree: 'Bachelor of Technology',
  specialization: 'Computer Science Engineering – AIML',
  duration: '2021 – 2025',
  cgpa: '7.8',
}

export const certifications = [
  { name: 'Python Essentials', issuer: 'Cisco', icon: 'Code2' },
  { name: 'Power BI Training', issuer: 'Infosys', icon: 'BarChart3' },
  { name: 'SQL for Data Science', issuer: 'IBM', icon: 'Database' },
]

export const achievements = [
  {
    icon: 'Binary',
    title: 'Solved 200+ DSA Problems',
    text: 'Solved 200+ Data Structures and Algorithms problems, sharpening problem-solving and algorithmic thinking.',
  },
  {
    icon: 'Star',
    title: '5-Star Python Badge',
    text: 'Earned a 5-Star Python Badge on HackerRank for consistent, high-quality problem solving.',
  },
  {
    icon: 'Users',
    title: 'Mentor — First-Time Coders',
    text: 'Mentor for the First-Time Coders community initiative, guiding newcomers into programming.',
  },
]

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
]
