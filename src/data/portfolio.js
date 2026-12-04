// src/data/portfolio.js

export const profile = {
  name: 'Samuel Rodríguez Solarte',
  shortName: 'Samuel RS',
  initials: 'SR',
  role: 'Junior Full-Stack Software Developer',
  education: 'Engineering Student',
  email: 'samrosolar2007@gmail.com',
  location: 'Cali, Colombia',
  resumeUrl: '#',
  // CORREGIDO: Las propiedades estaban dentro de 'socials', pero las usabas directamente en profile
  github: 'https://github.com/samrodri911',
  linkedin: 'https://www.linkedin.com/in/samuelrodriguezsolarte', // Agrega tu link real
  summary: "I am a Systems and Computing Engineering student at Pontificia Universidad Javeriana Cali, focused on building scalable full-stack applications. Currently advancing my hands-on development experience while maintaining a strong academic foundation."
}

export const mindsets = [
  {
    title: 'Engineering Mindset',
    description: 'Applying rigorous engineering principles to ensure robust, production-ready code.'
  },
  {
    title: 'Problem Solver',
    description: 'Deep diving into technical challenges to find elegant, efficient solutions.'
  },
  {
    title: 'Full-Stack Capability',
    description: 'End-to-end development from fluid user interfaces to optimized database queries.'
  }
]

export const languages = [
  { name: 'Python', description: 'Logic & Automation' },
  { name: 'TypeScript', description: 'Type Safety & Scalability' },
  { name: 'C++', description: 'Performance & Core Logic' },
  { name: 'SQL', description: 'Database Modeling' }
]

export const frameworks = [
  { name: 'React', description: 'Modern UI development with Hooks, Context API, and Tailwind CSS.' },
  { name: 'Next.js', description: 'Scalable server-side applications with modular architecture.' },
  { name: 'Supabase', description: 'BaaS for database management, Auth, and Real-time subscriptions.' },
  { name: 'Git & CI/CD', description: 'Version control and automated deployment pipelines.' }
]

export const otherKnowledge = [
  'RESTful APIs', 'Security / Agile', 'Software Architecture', 'UI/UX Principles', 'Docker', 'Unit Testing'
]

export const projects = [
  {
    title: 'Web Inventory System',
    description: 'Full-stack integration featuring real-time data synchronization and complex state management. Developed with a focus on scalability, clean architecture, and intuitive user experiences for enterprise-level logistics.',
    tech: ['React', 'Node.js', 'Supabase'],
    github: 'https://github.com/samrodri911/Inventario.git',
    live: 'https://inventario-ymfk.vercel.app/login',
    image: 'inventario.png',
  },
  {
    title: 'Game-Ants Engine',
    description: 'A performance-focused video game emphasizing Object-Oriented Programming (OOP), manual memory management, and efficient algorithm design for complex game mechanics.',
    tech: ['C++', 'OOP', 'Algorithms'],
    github: 'https://github.com/samrodri911/Game-Ants.git',
    image: 'hormigas.png'
  },
  {
    title: 'Sell&Buy',
    description: 'Smart marketplace that optimizes buying and selling experiences through AI. The system automates description generation and suggests competitive pricing for published products.',
    tech: ['React', 'Node.js', 'Vercel', 'AI Integration'],
    github: 'https://github.com/samrodri911/Sell-Buy',
    live: 'https://sellandbuy-five.vercel.app/',
    image: 'Sell&Buy.png',
  },
  {
    title: 'PreCare — Preoperative Monitoring',
    description: 'Phygital preoperative preparation platform designed under TRIZ methodology with two decoupled environments: a Patient Portal featuring an educational hub, staged checklists, and "Sofi" (an Ollama-powered AI voice/chat assistant), plus a real-time Clinical Traffic-Light Risk Dashboard built with Vue 3 and Supabase to prevent avoidable surgery cancellations.',
    tech: ['Vue 3', 'TypeScript', 'Supabase', 'Tailwind CSS', 'Ollama AI', 'FastAPI'],
    github: 'https://github.com/samrodri911/Monitoreo-Preoperatorio',
    live: 'https://monitoreo-preoperatorio.vercel.app/login',
    image: 'PreCare.png',
  },
  {
    title: 'Veterinary Clinic SQL Data Modeling',
    description: 'Comprehensive relational database design and SQL modeling in Oracle for a veterinary clinic. Structures clinical histories, pets, owners, veterinarians, consultations, surgeries, hospitalizations, daily monitoring, lab exams, billing, and medication inventory with strict referential integrity.',
    tech: ['Oracle SQL', 'Relational Modeling', 'Database Design'],
    image: 'Modelado_veterinaria.png',
  }
]
