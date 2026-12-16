import {
  Users,
  Compass,
  ShieldCheck,
  Stethoscope,
  BarChart3,
  Workflow
} from 'lucide-react';

export const executiveMembers = [
  {
    id: 'sandeep-bajaj',
    name: 'Dr. Sandeep Bajaj, MD',
    role: 'Founder & Chief Executive Officer',
    discipline: 'Clinical Leadership & Governance',
    image: '/images/team/Sandeep Bajaj, MD.png',
    credentials: 'Board-Certified Interventional Cardiologist & Internist',
    experience: '35+ Years Clinical Practice',
    bio: 'Board-certified cardiologist and healthcare operator leading Guardian’s mission to connect clinical insight with frontline action. Dr. Bajaj provides strategic direction and clinical governance across all population health and value-based care programs.',
    quote: 'Healthcare technology is only valuable when it serves the clinicians and patients living with its results.'
  },
  {
    id: 'joseph-macau',
    name: 'Joseph Macau, CPA, CGMA',
    role: 'Chief Financial Officer',
    discipline: 'Finance & Fiscal Governance',
    image: '/images/team/Joseph Macau, CGMA.png',
    credentials: 'Chartered Global Management Accountant',
    experience: '25+ Years Healthcare Economics',
    bio: 'Oversees Guardian’s financial architecture, risk modeling, and capital allocation. Directs economic strategies across risk-bearing healthcare partnerships, Medicare Shared Savings Program (MSSP) entities, and commercial value-based arrangements.',
    quote: 'Aligning clinical performance with fiscal viability secures lasting care models.'
  },
  {
    id: 'ganesh-ramachandran',
    name: 'Ganesh Ramachandran',
    role: 'Vice President of Operations',
    discipline: 'Operations & Service Delivery',
    image: '/images/team/Ganesh Ramachandran.png',
    credentials: 'Cross-Functional Healthtech Leader',
    experience: '25+ Years Health IT & Operations',
    bio: 'Directs cross-functional service delivery, client success, and operational scalability across provider networks. Brings extensive experience in EHR workflows, HIE data exchange, and high-reliability healthcare implementations.',
    quote: 'Rigorous process discipline makes advanced healthcare software truly work.'
  },
  {
    id: 'vikram-saini',
    name: 'Vikram J. Saini, JD',
    role: 'Director of Legal Affairs & Compliance',
    discipline: 'Legal & Regulatory Compliance',
    image: '/images/team/Vikram Saini.png',
    credentials: 'Healthcare Legal Counsel & Compliance Officer',
    experience: 'Regulatory Risk & Governance',
    bio: 'Leads regulatory compliance, HIPAA privacy safeguards, and value-based risk contracting. Combines clinical understanding with legal governance to ensure operational integrity and patient privacy.',
    quote: 'Uncompromising compliance protects both patient trust and organizational health.'
  },
  {
    id: 'richard-cairl',
    name: 'Richard Cairl, PhD',
    role: 'VP of Clinical Operations & Analytics',
    discipline: 'Quality Performance & Care Models',
    image: '/images/team/Richard Cairl, PhD.jpg',
    credentials: 'PhD Healthcare Systems Researcher',
    experience: '30+ Years Health Services Research',
    bio: 'Focuses on scaling Medicare Advantage quality performance, clinical operations, and structured community health interventions. Bridges empirical healthcare analytics with patient-centered care coordination.',
    quote: 'Sustainable healthcare relies on structured, empathetic community workflows.'
  },
  {
    id: 'david-weavil',
    name: 'David Weavil',
    role: 'Advisor for Growth & Partnerships',
    discipline: 'Strategic Growth & Diagnostic Alliances',
    image: '/images/team/David Weavil.png',
    credentials: 'Diagnostics Industry Leader & Advisor',
    experience: '30+ Years Healthcare Leadership',
    bio: 'Senior healthcare advisor guiding commercial market expansion, diagnostic innovation integration, and strategic partnerships between laboratory networks and health systems.',
    quote: 'True innovation bridges the gap between laboratory insight and clinical reality.'
  }
];

export const executiveConstellation = [
  {
    id: 'sandeep-bajaj',
    name: 'Dr. Sandeep Bajaj, MD',
    role: 'Clinical Leadership',
    discipline: 'Clinical Vision & Governance',
    tagline: 'Bringing clinical insight to real-world solutions.',
    icon: Stethoscope,
    image: '/images/team/Sandeep Bajaj, MD.png',
    credentials: 'Board-Certified Interventional Cardiologist & Internist',
    experience: '35+ Years Healthcare Practice',
    bio: 'Board-certified cardiologist and healthcare operator leading Guardian’s mission to connect clinical insight with frontline action. Guides clinical governance and long-term strategic direction.',
    quote: 'Healthcare technology is only valuable when it serves the clinicians and patients living with its results.',
    cx: 550,
    cy: 82,
    textSide: 'right',
    badgePos: 'bottom-right',
    spokeControl: { x: 550, y: 175 }
  },
  {
    id: 'richard-cairl',
    name: 'Richard Cairl, PhD',
    role: 'Quality & Analytics',
    discipline: 'Clinical Systems & Medicare Advantage',
    tagline: 'Turning data into better outcomes.',
    icon: BarChart3,
    image: '/images/team/Richard Cairl, PhD.jpg',
    credentials: 'PhD Healthcare Systems Researcher',
    experience: '30+ Years Clinical Operations',
    bio: 'Focuses on scaling Medicare Advantage quality performance and structured care interventions. Bridges empirical data with patient-centered community outcomes.',
    quote: 'Sustainable healthcare relies on structured, empathetic community workflows.',
    cx: 820,
    cy: 155,
    textSide: 'right',
    badgePos: 'bottom-left',
    spokeControl: { x: 710, y: 220 }
  },
  {
    id: 'vikram-saini',
    name: 'Vikram Saini, MD',
    role: 'Governance & Compliance',
    discipline: 'Governance & Compliance',
    tagline: 'Ensuring regulatory integrity and trust.',
    icon: ShieldCheck,
    image: '/images/team/Vikram Saini.png',
    credentials: 'Physician & Healthcare Legal Counsel',
    experience: 'Regulatory Risk & Governance',
    bio: 'Guides healthcare regulatory compliance, HIPAA privacy, and risk contracts. Unites clinical understanding with rigorous legal governance.',
    quote: 'Uncompromising compliance protects both patient trust and organizational health.',
    cx: 855,
    cy: 320,
    textSide: 'right',
    badgePos: 'bottom-left',
    spokeControl: { x: 715, y: 320 }
  },
  {
    id: 'david-weavil',
    name: 'David Weavil',
    role: 'Strategic Advisory',
    discipline: 'Growth & Strategic Advisory',
    tagline: 'Expanding access to what’s possible.',
    icon: Compass,
    image: '/images/team/David Weavil.png',
    credentials: 'Diagnostics Industry Pioneer',
    experience: '30+ Years Healthcare Leadership',
    bio: 'Senior healthcare advisor guiding commercial market expansion and strategic partnerships. Helps bridge diagnostic innovation with clinical practice.',
    quote: 'True innovation bridges the gap between laboratory insight and clinic reality.',
    cx: 550,
    cy: 555,
    textSide: 'right',
    badgePos: 'bottom-right',
    spokeControl: { x: 550, y: 465 }
  },
  {
    id: 'joseph-macau',
    name: 'Joseph Macau, CGMA',
    role: 'Finance & Governance',
    discipline: 'Finance & Fiscal Governance',
    tagline: 'Connecting clinical impact with fiscal sustainability.',
    icon: Users,
    image: '/images/team/Joseph Macau, CGMA.png',
    credentials: 'Chartered Global Management Accountant',
    experience: '25+ Years Healthcare Economics',
    bio: 'Oversees financial architecture, risk modeling, and capital allocation. Secures sustainable economics across risk-bearing healthcare partnerships.',
    quote: 'Aligning clinical performance with fiscal viability secures lasting care models.',
    cx: 280,
    cy: 485,
    textSide: 'left',
    badgePos: 'bottom-right',
    spokeControl: { x: 390, y: 420 }
  },
  {
    id: 'ganesh-ramachandran',
    name: 'Ganesh Ramachandran',
    role: 'Operations & Service Delivery',
    discipline: 'Operations & Service Delivery',
    tagline: 'Ensuring operational discipline in healthtech delivery.',
    icon: Workflow,
    image: '/images/team/Ganesh Ramachandran.png',
    credentials: 'Cross-Functional Healthtech Operator',
    experience: '25+ Years Healthtech Interface',
    bio: 'Directs service delivery, operational discipline, and client success across provider networks. Ensures high-reliability execution across healthcare client deployments.',
    quote: 'Rigorous process discipline makes advanced healthcare software truly work.',
    cx: 245,
    cy: 320,
    textSide: 'left',
    badgePos: 'bottom-right',
    spokeControl: { x: 385, y: 320 }
  }
];

export const onsiteTeam = [
  {
    id: 'jessica-lopez',
    name: 'Jessica Lopez',
    role: 'Director of Healthcare IT Operations',
    domain: 'IT Operations & Delivery',
    image: '/images/team/onsite/Jessica Lopez.png',
    initials: 'JL',
    bio: 'Coordinates healthcare IT operations and technology delivery. Bridges operational requirements and technical teams to support effective implementation and ongoing service delivery.'
  },
  {
    id: 'jairo-rodriguez',
    name: 'Jairo R. Rodriguez',
    role: 'Senior Software Architect Engineer',
    domain: 'Software Architecture & Systems',
    image: '/images/team/onsite/Jairo Rodriguez.png',
    initials: 'JR',
    bio: 'Designs software architecture and technical solutions to support Guardian’s application ecosystem. Helps maintain scalable systems and translate complex requirements into practical engineering designs.'
  },
  {
    id: 'joshua-chumley',
    name: 'Joshua Chumley',
    role: 'Data Analyst',
    domain: 'Analytics & Healthcare Insights',
    image: '/images/team/onsite/Joshua Chumley.png',
    initials: 'JC',
    bio: 'Analyzes healthcare and operational data to uncover useful insights. Supports data-driven decisions through data interpretation, reporting, and analytical workflows.'
  },
  {
    id: 'jose-santos',
    name: 'Jose Santos',
    role: 'Senior Data Architect',
    domain: 'Data Architecture & Modeling',
    image: '/images/team/onsite/Jose Santos.png',
    initials: 'JS',
    bio: 'Shapes data architecture to support reliable, consistent, and accessible information across systems. Helps establish the foundations for effective data integration and analytics.'
  },
  {
    id: 'carmen-penna',
    name: 'Carmen Penna',
    role: 'Senior Business Analyst',
    domain: 'Business Analysis & Requirements',
    image: '/images/team/onsite/Carmen Penna.jpg',
    initials: 'CP',
    bio: 'Translates business and stakeholder requirements into clear functional specifications. Works across teams to align application capabilities with operational needs.'
  },
  {
    id: 'sheila-haley',
    name: 'Sheila R. Haley',
    role: 'Senior Data Management Analyst / Test Specialist',
    domain: 'Data Quality & Verification',
    image: '/images/team/onsite/Sheila Haley.jpg',
    initials: 'SH',
    bio: 'Supports data quality, management, and application testing. Helps identify inconsistencies and verify that solutions meet expected functional and data requirements.'
  }
];

export const offshoreTeam = [
  {
    id: 'raghavendra-tg',
    name: 'Raghavendra TG',
    role: 'Engineering Manager',
    domain: 'Engineering Leadership',
    image: '/images/team/offshore/Raghavendra TG.png',
    initials: 'RT',
    tagline: 'Engineering Leadership & Delivery',
    bio: 'Leads engineering execution across Guardian’s software development initiatives. Coordinates technical delivery and helps align engineering priorities with product and business objectives.'
  },
  {
    id: 'rajiv-jose',
    name: 'Rajiv Jose',
    role: 'Senior Technical Lead',
    domain: 'Technical Governance',
    image: '/images/team/offshore/Rajiv.png',
    initials: 'RJ',
    tagline: 'Quality & Architectural Oversight',
    bio: 'Guides technical implementation and supports engineering decisions across development projects. Helps maintain code quality, consistency, and reliable delivery.'
  },
  {
    id: 'suhil-mushtaq',
    name: 'Suhil Mushtaq',
    role: 'Technical Lead',
    domain: 'Architecture & Development',
    image: '/images/team/offshore/Suhail Mushtaq.png',
    initials: 'SM',
    tagline: 'Full-Stack Architecture & Standards',
    bio: 'Coordinates technical implementation and guides development activities within the team. Helps resolve complex technical challenges and maintain consistent engineering standards.'
  },
  {
    id: 'abinash-mishra',
    name: 'Abinash Mishra',
    role: 'Senior Software Engineer',
    domain: 'Application Engineering',
    image: '/images/team/offshore/Abinash Mishra.png',
    initials: 'AM',
    tagline: 'Platform & Feature Development',
    bio: 'Develops and enhances Guardian’s software applications and platform capabilities. Contributes to implementing features, resolving technical issues, and improving application reliability.'
  },
  {
    id: 'sokkanathan-k',
    name: 'Sokkanathan K',
    role: 'Senior Designer',
    domain: 'UI/UX & Product Design',
    image: '/images/team/offshore/Sokkanathan K.png',
    initials: 'SK',
    tagline: 'Healthcare Experience & Interface Systems',
    bio: 'Designs user experiences and interfaces for Guardian’s healthcare applications. Collaborates with product and engineering teams to turn complex healthcare workflows into clear, usable experiences.'
  },
  {
    id: 'nalamati-lakshmi',
    name: 'Nalamati Vara Lakshmi',
    role: 'Senior Tester Engineer',
    domain: 'Quality Assurance & Testing',
    image: '/images/team/offshore/Nalamati Vara Lakshmi.png',
    initials: 'NL',
    tagline: 'Quality Assurance & Automated Testing',
    bio: 'Tests application functionality and verifies that software behaves as expected. Identifies defects and supports the delivery of dependable software releases.'
  },
  {
    id: 'apoorva-sm',
    name: 'Apoorva SM',
    role: 'Engineering Operation Coordinator',
    domain: 'Engineering Operations',
    image: '/images/team/offshore/Apoorva SM.png',
    initials: 'AS',
    tagline: 'Operational Execution & Tracking',
    bio: 'Coordinates engineering activities and supports the smooth execution of development operations. Helps maintain alignment across tasks, teams, and delivery processes.'
  },
  {
    id: 'balaji-devendiran',
    name: 'Balaji Devendiran',
    role: 'Senior SQL Developer',
    domain: 'Database & Data Operations',
    image: '/images/team/offshore/Balaji D.png',
    initials: 'BD',
    tagline: 'Query & Schema Optimization',
    bio: 'Develops and optimizes database queries, stored procedures, and data operations. Helps ensure efficient data access and reliable database performance.'
  },
  {
    id: 'yashwanth-kumar',
    name: 'Yashwanth Vittal Kumar',
    role: 'Software Developer',
    domain: 'Feature Engineering',
    image: '/images/team/offshore/Yashwanth V.png',
    initials: 'YK',
    tagline: 'Component & Systems Development',
    bio: 'Builds and maintains application features and software components. Contributes to implementing product requirements and improving existing functionality.'
  },
  {
    id: 'darshan-umesha',
    name: 'Darshan Umesha',
    role: 'Junior Software Developer',
    domain: 'Application Development',
    image: '/images/team/offshore/Darshan U.png',
    initials: 'DU',
    tagline: 'Application Support & Enhancements',
    bio: 'Contributes to application development, feature implementation, and software maintenance. Works with the engineering team to improve existing functionality and deliver product enhancements.'
  }
];
