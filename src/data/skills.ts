export type Skill = {
  name: string
  level: number 
  note?: string
  
  logo?: string
}

export type SkillCategory = {
  id: string
  title: string
  blurb: string
  icon: 'code' | 'layout' | 'server' | 'brain' | 'wrench' | 'shield' | 'palette' | 'eye'
  skills: Skill[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'datascience',
    title: 'Data Science & ML',
    blurb: 'Where most of my curiosity and career focus goes.',
    icon: 'brain',
    skills: [
      { name: 'Python', level: 92, note: 'ML, data, automation', logo: 'https://cdn.simpleicons.org/python/3776AB' },
      { name: 'Pandas', level: 91, note: 'Wrangling & feature work', logo: 'https://cdn.simpleicons.org/pandas/150458' },
      { name: 'NumPy', level: 89, note: 'Vectorised computation', logo: 'https://cdn.simpleicons.org/numpy/013243' },
      { name: 'Scikit-learn', level: 86, note: 'Pipelines, tuning, metrics', logo: 'https://cdn.simpleicons.org/scikitlearn/F7931E' },
      { name: 'Matplotlib', level: 87, note: 'Publication-quality charts', logo: 'https://cdn.simpleicons.org/plotly/3F4F75' },
      { name: 'Seaborn', level: 84, note: 'Statistical visualisation', logo: 'https://cdn.simpleicons.org/python/4C72B0' },
      { name: 'Jupyter', level: 88, note: 'Notebooks & experiments', logo: 'https://cdn.simpleicons.org/jupyter/F37626' },
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    blurb: 'Languages I reach for when solving problems.',
    icon: 'code',
    skills: [
      { name: 'Python', level: 92, note: 'Primary language', logo: 'https://cdn.simpleicons.org/python/3776AB' },
      { name: 'C++', level: 76, note: 'DSA & problem solving', logo: 'https://cdn.simpleicons.org/cplusplus/00599C' },
      { name: 'JavaScript', level: 85, note: 'ES2022+, async patterns', logo: 'https://cdn.simpleicons.org/javascript/F7DF1E' },
      { name: 'SQL', level: 80, note: 'Joins, windows, aggregation', logo: 'https://cdn.simpleicons.org/postgresql/4169E1' },
    ],
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    blurb: 'Securing systems and understanding threats.',
    icon: 'shield',
    skills: [
      { name: 'Kali Linux', level: 82, note: 'Penetration testing distro', logo: 'https://cdn.simpleicons.org/kalilinux/557C94' },
      { name: 'Wireshark', level: 78, note: 'Packet analysis & sniffing', logo: 'https://cdn.simpleicons.org/wireshark/1679A7' },
      { name: 'Nmap', level: 80, note: 'Network scanning & recon', logo: 'https://cdn.simpleicons.org/nmap/0E83CD' },
      { name: 'Burp Suite', level: 74, note: 'Web app security testing', logo: 'https://cdn.simpleicons.org/burpsuite/FF6633' },
      { name: 'Metasploit', level: 72, note: 'Exploit framework', logo: 'https://cdn.simpleicons.org/metasploit/2596CD' },
      { name: 'Linux', level: 84, note: 'Shell, services, hardening', logo: 'https://cdn.simpleicons.org/linux/FCC624' },
    ],
  },
  {
    id: 'frontend',
    title: 'Web Development',
    blurb: 'Part-time craft — interfaces that feel fast.',
    icon: 'layout',
    skills: [
      { name: 'HTML', level: 94, note: 'Semantic & accessible', logo: 'https://cdn.simpleicons.org/html5/E34F26' },
      { name: 'CSS', level: 90, note: 'Grid, Flexbox, animation', logo: 'https://cdn.simpleicons.org/css3/1572B6' },
      { name: 'React', level: 88, note: 'Hooks, context, suspense', logo: 'https://cdn.simpleicons.org/react/61DAFB' },
      { name: 'Tailwind CSS', level: 91, note: 'Design systems at speed', logo: 'https://cdn.simpleicons.org/tailwindcss/06B6D4' },
      { name: 'JavaScript', level: 85, note: 'DOM, events, async', logo: 'https://cdn.simpleicons.org/javascript/F7DF1E' },
    ],
  },
  {
    id: 'design',
    title: 'Design & Tools',
    blurb: 'The creative side and dev workbench.',
    icon: 'palette',
    skills: [
      { name: 'Canva', level: 90, note: 'Presentations, graphics, branding', logo: 'https://cdn.simpleicons.org/canva/00C4CC' },
      { name: 'Git', level: 88, note: 'Branching & rebasing', logo: 'https://cdn.simpleicons.org/git/F05032' },
      { name: 'GitHub', level: 90, note: 'Actions, PR workflow', logo: 'https://cdn.simpleicons.org/github/ffffff' },
      { name: 'VS Code', level: 94, note: 'Tuned for Python & TS', logo: 'https://cdn.simpleicons.org/visualstudiocode/007ACC' },
      { name: 'Docker', level: 72, note: 'Containerised environments', logo: 'https://cdn.simpleicons.org/docker/2496ED' },
    ],
  },
  {
    id: 'cv',
    title: 'Computer Vision',
    blurb: 'Seeing the world through algorithms.',
    icon: 'eye',
    skills: [
      { name: 'OpenCV', level: 84, note: 'Real-time vision pipelines', logo: 'https://cdn.simpleicons.org/opencv/5C3EE8' },
      { name: 'MediaPipe', level: 79, note: 'Hand & pose tracking', logo: 'https://cdn.simpleicons.org/google/4285F4' },
      { name: 'Machine Learning', level: 88, note: 'Supervised & unsupervised', logo: 'https://cdn.simpleicons.org/tensorflow/FF6F00' },
    ],
  },
]


export const allSkills = skillCategories.flatMap((c) => c.skills.map((s) => s.name))
