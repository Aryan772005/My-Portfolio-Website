

export const profile = {
  name: 'Aryan Singh Tariani',
  firstName: 'Aryan',
  initials: 'A',
  headline: 'Data Scientist & Cybersecurity Enthusiast',
  roles: [
    'Data Scientist',
    'Python Developer',
    'Part-time Web Developer',
    'Cybersecurity Enthusiast',
    'Canva Designer',
    'Machine Learning Enthusiast',
  ],
  subtitle:
    'Turning data into insight, building secure systems, crafting clean web experiences, and designing with purpose — powered by Python, ML, and modern tools.',
  location: 'Siliguri, West Bengal, India',
  available: true,

  phone: '+91 94750 02048',
  phoneHref: 'tel:+919475002048',

  email: 'aryansinghtariani@gmail.com',
  emailIsPlaceholder: false,

  
  resumeUrl: '/resume.pdf',
  resumeIsPlaceholder: false,

  
  photo: '/profile-photo.jpeg',
  photoFallback: '/profile-placeholder.svg',
} as const

export type SocialLink = {
  label: string
  href: string
  icon: 'github' | 'linkedin' | 'code' | 'mail'
  handle: string
}

export const socials: SocialLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/Aryan772005',
    icon: 'github',
    handle: '@Aryan772005',
  },
  {
    
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/aryan-singh-tariani',
    icon: 'linkedin',
    handle: 'aryan-singh-tariani',
  },
  {
    
    label: 'LeetCode',
    href: 'https://leetcode.com/u/Aryan_Gladiator/',
    icon: 'code',
    handle: 'aryan_tariani',
  },
  {
    label: 'Email',
    href: `mailto:${profile.email}`,
    icon: 'mail',
    handle: profile.email,
  },
]

export const githubUsername = 'Aryan772005'


export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID ?? '',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? '',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? '',
}


const isRealValue = (v: string) => {
  const s = v.trim()
  return s.length > 0 && !/^your_|_here$|^xxx/i.test(s)
}

export const isEmailjsConfigured =
  isRealValue(emailjsConfig.serviceId) &&
  isRealValue(emailjsConfig.templateId) &&
  isRealValue(emailjsConfig.publicKey)

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Security', href: '#security' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
] as const
