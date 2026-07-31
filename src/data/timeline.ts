export type TimelineItem = {
  title: string
  org: string
  period: string
  type: 'work' | 'training' | 'project' | 'education'
  description: string
  points: string[]
  tech?: string[]
}

export const experience: TimelineItem[] = [
  {
    title: 'Data Science Intern',
    org: 'LinuxWorld Informatics Pvt Ltd',
    period: 'June — July 2026',
    type: 'work',
    description:
      'Worked through the full analytics lifecycle on real datasets — from raw ingestion and cleaning to modelling and presenting findings to non-technical stakeholders.',
    points: [
      'Built end-to-end ML pipelines covering preprocessing, training and evaluation',
      'Delivered exploratory analyses that shaped downstream feature decisions',
      'Presented model results and limitations to a non-technical audience',
    ],
    tech: ['Python', 'Pandas', 'Scikit-learn', 'SQL'],
  },
  {
    title: 'AI & Machine Learning Training',
    org: 'Structured Certification Track',
    period: '2026',
    type: 'training',
    description:
      'An intensive programme covering the ML landscape end to end: supervised and unsupervised learning, model evaluation, neural network fundamentals and deployment practice.',
    points: [
      'Studied regression, classification, clustering and dimensionality reduction',
      'Implemented algorithms from scratch to understand the mathematics beneath them',
      'Completed capstone projects on real-world datasets',
    ],
    tech: ['Machine Learning', 'NumPy', 'Scikit-learn', 'Matplotlib'],
  },
  {
    title: 'Linux & Systems Development',
    org: 'Self-Directed',
    period: '2026',
    type: 'project',
    description:
      'Daily driving Linux for development: shell scripting, environment management, containerisation and the tooling that makes an ML workflow reproducible.',
    points: [
      'Automated repetitive workflows with shell scripting',
      'Containerised Python environments with Docker for reproducible runs',
      'Configured development environments and services from the command line',
    ],
    tech: ['Linux', 'Bash', 'Docker', 'Git'],
  },
  {
    title: 'Full Stack Project Work',
    org: 'Independent',
    period: '2026',
    type: 'project',
    description:
      'Designing and shipping complete web applications — building the interface, wiring the data layer, and folding ML models into products people can actually use.',
    points: [
      'Built responsive React interfaces with Tailwind CSS design systems',
      'Integrated Firebase and Supabase for auth, storage and realtime data',
      'Deployed production applications with CI and performance budgets',
    ],
    tech: ['React', 'Tailwind CSS', 'Firebase', 'Supabase'],
  },
]

export const education: TimelineItem[] = [
  {
    title: 'Bachelor of Technology — Computer Science',
    org: 'Desh Bhagat University',
    period: '2024 — 2028',
    type: 'education',
    description:
      "I'm currently in my 3rd year of BTech, diving deep into computer science fundamentals. Instead of just memorising theory, I focus on building things—mostly around AI and machine learning.",
    points: [
      'Maintaining a CGPA of ~8.5 while balancing projects and coursework',
      'Solid foundation in Data Structures, Algorithms, and Operating Systems',
      'Actively exploring Artificial Intelligence and Machine Learning',
      'Everything I build is 100% human-generated, fueled by late-night curiosity',
    ],
  },
  {
    
    title: 'Higher Secondary Education',
    org: 'Senior Secondary School',
    period: '2020 — 2022',
    type: 'education',
    description: 'Science stream with Mathematics and Computer Science.',
    points: [
      'Physics, Chemistry, Mathematics and Computer Science',
      'First exposure to programming and computational thinking',
    ],
  },
]

export type Certification = {
  title: string
  issuer: string
  year: string
  blurb: string
  credentialUrl?: string
  thumbnailUrl?: string
  status: 'earned' | 'in-progress'
}

export const certifications: Certification[] = [
  {
    title: 'Research Based Summer Industrial Internship (Data Science & ML)',
    issuer: 'LinuxWorld Informatics Pvt Ltd',
    year: '2026',
    blurb:
      'Transforming Business Intelligence with Data Science, Machine Learning & Artificial Intelligence for Predictive Analytics.',
    status: 'earned',
    credentialUrl: '/internship_certificate.pdf',
    thumbnailUrl: '/internship_certificate.png',
  },
  {
    title: 'IBM Data Science Professional Certificate',
    issuer: 'IBM',
    year: '2025',
    blurb:
      'Nine-course professional track covering Python for data science, databases and SQL, data analysis, visualisation and applied machine learning.',
    status: 'earned',
    credentialUrl: '/ibm_python_certificate.pdf',
    thumbnailUrl: '/ibm_python_certificate.png',
  },
  {
    title: 'IBM Data Analyst Professional Certificate',
    issuer: 'IBM',
    year: '2025',
    blurb:
      'Analytics fundamentals through Excel, SQL, Python and dashboarding — including the full lifecycle from data collection to stakeholder reporting.',
    status: 'earned',
  },
  {
    title: 'Google Data Analytics Professional Certificate',
    issuer: 'Google',
    year: '2024',
    blurb:
      'Google’s analytics programme covering the ask–prepare–process–analyse–share–act framework, with R, SQL and Tableau in practice.',
    status: 'earned',
    credentialUrl: '/google_analytics_certificate.pdf',
    thumbnailUrl: '/google_analytics_certificate.png',
  },
  {
    title: 'Deep Learning Specialisation',
    issuer: 'In Progress',
    year: '2026',
    blurb:
      'Neural networks, convolutional architectures and sequence models — currently working through the theory alongside implementation practice.',
    status: 'in-progress',
  },
]

export type Stat = { label: string; value: number; suffix?: string; icon: string }

export const stats: Stat[] = [
  { label: 'Projects Built', value: 15, suffix: '+', icon: 'rocket' },
  { label: 'Technologies', value: 22, suffix: '+', icon: 'layers' },
  { label: 'Certificates', value: 8, suffix: '+', icon: 'award' },
  { label: 'Repositories', value: 30, suffix: '+', icon: 'git' },
  { label: 'Years Learning', value: 3, suffix: '+', icon: 'clock' },
]

export type Testimonial = {
  quote: string
  name: string
  role: string
  initials: string
}


export const testimonials: Testimonial[] = [
  {
    quote:
      'Aryan approaches machine learning problems with genuine rigour — he questions the data before he trusts the model, which is rarer than it should be.',
    name: 'Placeholder Name',
    role: 'Mentor · Data Science',
    initials: 'PN',
  },
  {
    quote:
      'He shipped a working computer vision prototype in days, then spent the following week making it robust. That instinct for finishing properly stood out.',
    name: 'Placeholder Name',
    role: 'Project Collaborator',
    initials: 'PN',
  },
  {
    quote:
      'Clear communicator. He explained the trade-offs in his model selection to a non-technical room and everybody left understanding the decision.',
    name: 'Placeholder Name',
    role: 'Programme Lead',
    initials: 'PN',
  },
  {
    quote:
      'Reliable, curious and detail-oriented. The kind of engineer who reads the documentation properly and then improves on it.',
    name: 'Placeholder Name',
    role: 'Peer Developer',
    initials: 'PN',
  },
]
