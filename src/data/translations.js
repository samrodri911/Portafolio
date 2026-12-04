export const translations = {
  en: {
    nav: {
      home: 'Home',
      projects: 'Projects',
      about: 'About',
      contact: 'Contact',
      resume: 'Resume'
    },
    hero: {
      availability: 'AVAILABLE FOR WORK',
      role: 'Junior Full-Stack Software Developer',
      education: 'Engineering Student',
      subtitle: 'bridging the gap between theoretical excellence and scalable code.',
      viewProjects: 'View Projects',
      contactMe: 'Contact Me'
    },
    about: {
      title: 'About Me',
      professionalSummary: 'Professional Summary',
      summary: "I am a Systems and Computing Engineering student at Pontificia Universidad Javeriana Cali, focused on building scalable full-stack applications. Currently advancing my hands-on development experience while maintaining a strong academic foundation.",
      approach: "My approach is centered on optimizing performance and user experience while maintaining clean, maintainable codebases. I thrive on solving complex architectural problems and learning emerging technologies.",
      downloadCV: 'Download CV'
    },
    projects: {
      title: 'Featured Projects',
      description: 'A showcase of my recent work in full-stack development and architectural system design.',
      sourceCode: 'Source Code',
      liveDemo: 'Live Demo',
      // Lista de proyectos para traducción dinámica
      items: [
        {
          title: 'Web Inventory System',
          description: 'Full-stack integration featuring real-time data synchronization and complex state management. Developed with a focus on scalability, clean architecture, and intuitive user experiences for enterprise-level logistics.'
        },
        {
          title: 'Game-Ants Engine',
          description: 'A performance-focused video game emphasizing Object-Oriented Programming (OOP), manual memory management, and efficient algorithm design for complex game mechanics.'
        },
        {
          title: 'Sell-Buy',
          description: 'Smart marketplace that optimizes buying and selling experiences through AI. The system automates description generation and suggests competitive pricing for published products.'
        },
        {
          title: 'PreCare — Preoperative Monitoring',
          description: 'Phygital preoperative preparation platform designed under TRIZ methodology with two decoupled environments: a Patient Portal featuring an educational hub, staged checklists, and "Sofi" (an Ollama-powered AI voice/chat assistant), plus a real-time Clinical Traffic-Light Risk Dashboard built with Vue 3 and Supabase to prevent avoidable surgery cancellations.'
        },
        {
          title: 'Veterinary Clinic SQL Data Modeling',
          description: 'Comprehensive relational database design and SQL modeling in Oracle for a veterinary clinic. Structures clinical histories, pets, owners, veterinarians, consultations, surgeries, hospitalizations, daily monitoring, lab exams, billing, and medication inventory with strict referential integrity.'
        }
      ]
    },
    contact: {
      title: "Let's build something",
      highlight: 'remarkable',
      together: 'together.',
      text: 'I am currently open to new opportunities and collaborations. Whether you have a question or just want to say hi, my inbox is always open!'
    },
    footer: {
      rights: 'All rights reserved.',
      backToTop: 'Back to top'
    },
    mindsets: {
      engineering: {
        title: 'Engineering Mindset',
        description: 'Applying rigorous engineering principles to ensure robust, production-ready code.'
      },
      problemSolver: {
        title: 'Problem Solver',
        description: 'Deep diving into technical challenges to find elegant, efficient solutions.'
      },
      fullStack: {
        title: 'Full-Stack Capability',
        description: 'End-to-end development from fluid user interfaces to optimized database queries.'
      }
    },
    skills: {
      title: 'Skills & Education',
      languages: 'Languages',
      toolsFrameworks: 'Tools & Frameworks',
      otherKnowledge: 'Other Knowledge',
      // Listas para traducción dinámica
      languagesItems: [
        { name: 'Python', description: 'Logic & Automation' },
        { name: 'TypeScript', description: 'Type Safety & Scalability' },
        { name: 'C++', description: 'Performance & Core Logic' },
        { name: 'SQL', description: 'Database Modeling' }
      ],
      frameworksItems: [
        { name: 'React', description: 'Modern UI development with Hooks, Context API, and Tailwind CSS.' },
        { name: 'Next.js', description: 'Scalable server-side applications with modular architecture.' },
        { name: 'Supabase', description: 'BaaS for database management, Auth, and Real-time subscriptions.' },
        { name: 'Git & CI/CD', description: 'Version control and automated deployment pipelines.' }
      ]
    },
  },
  es: {
    nav: {
      home: 'Inicio',
      projects: 'Proyectos',
      about: 'Sobre Mí',
      contact: 'Contacto',
      resume: 'Currículum'
    },
    hero: {
      availability: 'DISPONIBLE PARA TRABAJAR',
      role: 'Desarrollador Full-Stack Junior',
      education: 'Estudiante de Ingeniería',
      subtitle: 'conectando la excelencia teórica con código escalable.',
      viewProjects: 'Ver Proyectos',
      contactMe: 'Contáctame'
    },
    about: {
      title: 'Sobre Mí',
      professionalSummary: 'Resumen Profesional',
      summary: "Soy estudiante de Ingeniería de Sistemas y Computación en la Pontificia Universidad Javeriana Cali, enfocado en construir aplicaciones full-stack escalables. Actualmente avanzando mi experiencia práctica en desarrollo mientras mantengo una base académica sólida.",
      approach: "Mi enfoque se centra en optimizar el rendimiento y la experiencia de usuario mientras mantengo bases de código limpias y mantenibles. Me apasiona resolver problemas arquitectónicos complejos y aprender tecnologías emergentes.",
      downloadCV: 'Descargar CV'
    },
    projects: {
      title: 'Proyectos Destacados',
      description: 'Una muestra de mi trabajo reciente en desarrollo full-stack y diseño de sistemas arquitectónicos.',
      sourceCode: 'Código Fuente',
      liveDemo: 'Demo en Vivo',
      // Traducción de los items específicos
      items: [
        {
          title: 'Sistema de Inventario Web',
          description: 'Integración full-stack con sincronización de datos en tiempo real y gestión de estado compleja. Desarrollado con enfoque en escalabilidad, arquitectura limpia y experiencias de usuario intuitivas para logística empresarial.'
        },
        {
          title: 'Motor Game-Ants',
          description: 'Un videojuego enfocado en el rendimiento que enfatiza la Programación Orientada a Objetos (POO), gestión manual de memoria y diseño de algoritmos eficientes para mecánicas complejas.'
        },
        {
          title: 'Sell&Buy',
          description: 'Marketplace inteligente que optimiza las experiencias de compra y venta mediante IA. El sistema automatiza la generación de descripciones y sugiere precios competitivos para productos publicados.'
        },
        {
          title: 'PreCare — Monitoreo Preoperatorio',
          description: 'Plataforma web clínica phygital para la preparación prequirúrgica diseñada bajo metodología TRIZ con dos entornos desacoplados: un Portal del Paciente con centro educativo, cronograma de pautas y la asistente IA por voz y chat "Sofi" (Ollama), y un Tablero Clínico Semáforo de Riesgo en tiempo real con Vue 3 y Supabase para evitar cancelaciones quirúrgicas.'
        },
        {
          title: 'Modelado de Datos SQL — Clínica Veterinaria',
          description: 'Diseño y modelado relacional completo en Oracle SQL para una clínica veterinaria. Estructura historias clínicas, mascotas, propietarios, veterinarios, consultas, cirugías, hospitalizaciones, monitoreo diario, exámenes de laboratorio, facturación e inventario de medicamentos con estricta integridad referencial.'
        }
      ]
    },
    skills: {
      title: 'Habilidades y Educación',
      languages: 'Lenguajes',
      toolsFrameworks: 'Herramientas y Frameworks',
      otherKnowledge: 'Otros Conocimientos',
      languagesItems: [
        { name: 'Python', description: 'Lógica y Automatización' },
        { name: 'TypeScript', description: 'Seguridad de Tipos y Escalabilidad' },
        { name: 'C++', description: 'Rendimiento y Lógica de Núcleo' },
        { name: 'SQL', description: 'Modelado de Bases de Datos' }
      ],
      frameworksItems: [
        { name: 'React', description: 'Desarrollo de UI moderna con Hooks, Context API y Tailwind CSS.' },
        { name: 'Next.js', description: 'Aplicaciones escalables del lado del servidor con arquitectura modular.' },
        { name: 'Supabase', description: 'BaaS para gestión de bases de datos, Auth y suscripciones en tiempo real.' },
        { name: 'Git & CI/CD', description: 'Control de versiones y pipelines de despliegue automatizado.' }
      ]
    },
    contact: {
      title: 'Construyamos algo',
      highlight: 'extraordinario',
      together: 'juntos.',
      text: 'Actualmente estoy abierto a nuevas oportunidades y colaboraciones. Ya sea que tengas una pregunta o solo quieras saludar, ¡mi bandeja de entrada siempre está abierta!'
    },
    footer: {
      rights: 'Todos los derechos reservados.',
      backToTop: 'Volver arriba'
    },
    mindsets: {
      engineering: {
        title: 'Mentalidad de Ingeniería',
        description: 'Aplicando principios rigurosos de ingeniería para asegurar código robusto y listo para producción.'
      },
      problemSolver: {
        title: 'Solucionador de Problemas',
        description: 'Profundizando en desafíos técnicos para encontrar soluciones elegantes y eficientes.'
      },
      fullStack: {
        title: 'Capacidad Full-Stack',
        description: 'Desarrollo de extremo a extremo, desde interfaces fluidas hasta consultas de base de datos optimizadas.'
      }
    }
  }
}