import type {
  Project,
  SkillGroup,
  StatMetric,
  EducationItem,
  CourseItem,
  Lang,
} from "../types/portfolio";

export const PROFILE = {
  name: "Federico Benjamin Diaz",
  role: {
    es: "Analista Programador · Software Engineer",
    en: "Programming Analyst · Software Engineer",
  },
  location: {
    es: "Buenos Aires, Argentina",
    en: "Buenos Aires, Argentina",
  },
  email: "fedediaz1934@gmail.com",
  linkedin: "https://linkedin.com/in/federicob-diaz",
  github: "https://github.com/febdiak",
  cvFile: "/DiazFederico_CV.pdf",
  summary: {
  es: "Me interesa transformar necesidades reales en soluciones de software bien diseñadas, mantenibles y alineadas con los objetivos del negocio. Combino análisis, criterio técnico y buenas prácticas de ingeniería a lo largo del desarrollo.",
  en: "I enjoy turning real-world needs into well-designed, maintainable software solutions aligned with business goals. I combine problem analysis, technical judgment, and software engineering best practices throughout the development process.",
},
};


export const ABOUT_ME = {
  heading: {
    es: 'Sobre mí',
    en: 'About me',
  },
  paragraphs: {
    es: [
      'Soy estudiante avanzado de Ingeniería en Informática en la Universidad Nacional Arturo Jauretche, a tres materias de graduarme. También cuento con el título intermedio de Analista Programador, con un promedio de 8,11 / 10.',
      'Me interesa comprender los problemas, modelar correctamente el dominio y diseñar soluciones mantenibles y escalables. Integro la inteligencia artificial en mi proceso de desarrollo para investigar, contrastar ideas y acelerar iteraciones, validando sus resultados y manteniendo la responsabilidad sobre las decisiones técnicas y el código final.',
    ],
    en: [
      'I am an advanced Computer Engineering student at Universidad Nacional Arturo Jauretche, with just three courses remaining before graduation. I also hold an intermediate degree in Programming Analysis, with a GPA of 8.11 / 10.',
      'I am interested in understanding problems, properly modeling domains, and designing maintainable and scalable solutions. I integrate AI into my development process to research, challenge ideas, and accelerate iterations, validating its outputs while retaining responsibility for technical decisions and the final code.',
    ],
  },
  metrics: [
    {
      value: '3',
      label: {
        es: 'Materias para ser ingeniero',
        en: 'Courses until graduation',
      },
    },
    {
      value: '8.11',
      label: {
        es: 'Promedio Analista Programador',
        en: 'Programming Analyst GPA',
      },
    },
    {
      value: 'B2',
      label: {
        es: 'Nivel de inglés',
        en: 'English proficiency',
      },
    },
  ] satisfies StatMetric[],
};

export const PROJECTS: Project[] = [
  {
    id: "mafemapos",
    title: "MafemaPOS",
    subtitle: {
      es: "Sistema de Punto de Venta y Gestión Comercial (Desktop)",
      en: "Point of Sale & Retail Management System (Desktop)",
    },
    date: {
      es: "Dic 2026",
      en: "Dec 2026",
    },
    category: "Desktop",
    featured: true,
    coverImage: "/projects/mafemapos.png",
    gallery: ["/projects/mafemapos.png", "/projects/mafemapos-2.png"],
    shortDescription: {
      es: "Aplicación de escritorio para Windows (C# / WPF) orientada a pequeños comercios. Permite gestionar productos, compras, ventas, inventario FIFO, caja y reportes, con almacenamiento local y funcionamiento sin conexión a Internet.",
      en: "Windows desktop application (C# / WPF) designed for small retail businesses. It manages products, purchases, sales, FIFO inventory, cash operations, and reporting, with local storage and offline functionality.",
    },
    architectureDetails: {
      es: [
        "Arquitectura en 4 capas (Domain, Application, Infrastructure, WPF) separando reglas de dominio, casos de uso, persistencia e interfaz gráfica.",
        "Desarrollada en C# con .NET 9, WPF, CommunityToolkit.Mvvm y Microsoft.Extensions.Hosting.",
        "Persistencia local automática con SQLite y Entity Framework Core 9.",
        "Inventario con costeo FIFO por capas, control de caja/arqueos, ajustes con motivo registrado y reportes de rentabilidad y reposición.",
        "Distribución autocontenida (sin requerir .NET instalado) mediante instalador de Windows (Inno Setup) y versión portable x64.",
      ],
      en: [
        "4-layer architecture (Domain, Application, Infrastructure, WPF) separating domain rules, use cases, persistence, and UI.",
        "Built with C#, .NET 9, WPF, CommunityToolkit.Mvvm, and Microsoft.Extensions.Hosting.",
        "Automatic local persistence using SQLite and Entity Framework Core 9.",
        "FIFO inventory costing layers, cash register/reconciliation, logged stock adjustments, and profitability/restock reports.",
        "Self-contained distribution (no manual .NET installation required) via Windows installer (Inno Setup) and portable x64 zip.",
      ],
    },
    stack: ["C#", ".NET 9", "WPF", "EF Core 9", "SQLite", "MVVM"],
    repoUrl: "https://github.com/FebdiaK/MafemaPOS",
    demoUrl: "https://github.com/FebdiaK/MafemaPOS/releases/latest",
  },
  {
    id: "feruturnos",
    title: "FeruTurnos",
    subtitle: {
      es: "App Móvil de Reserva de Canchas Deportivas",
      en: "Sports Field Booking Mobile App",
    },
    date: {
      es: "May 2026 - Jun 2026",
      en: "May 2026 - Jun 2026",
    },
    category: "Mobile",
    featured: true,
    coverImage: "/projects/feruturnos.png",
    gallery: ["/projects/feruturnos.png"],
    shortDescription: {
      es: "Aplicación nativa Android para buscar canchas deportivas cercanas mediante geolocalización y gestionar reservas.",
      en: "Native Android application for finding nearby sports facilities using geolocation and managing bookings.",
    },
    architectureDetails: {
      es: [
        "Interfaz moderna y adaptable construida con Kotlin, Jetpack Compose y Material Design 3.",
        "Integración de Firebase Authentication, Cloud Firestore, Firebase Storage y Firebase Cloud Messaging (FCM).",
        "Mapas interactivos, marcadores y geolocalización mediante OpenStreetMap y OsmDroid.",
      ],
      en: [
        "Modern, adaptable UI built with Kotlin, Jetpack Compose, and Material Design 3.",
        "Integration of Firebase Authentication, Cloud Firestore, Firebase Storage, and Firebase Cloud Messaging (FCM).",
        "Interactive maps, markers, and geolocation powered by OpenStreetMap and OsmDroid.",
      ],
    },
    stack: [
      "Kotlin",
      "Jetpack Compose",
      "Material 3",
      "Firebase",
      "OpenStreetMap",
    ],
    repoUrl: "https://github.com/febdiak/feru-turnos",
  },
  {
    id: "rentify",
    title: "Rentify",
    subtitle: {
      es: "Plataforma de Reservas y Pagos de Vehículos",
      en: "Vehicle Booking & Payment Platform",
    },
    date: {
      es: "Mar 2025 - Jul 2025",
      en: "Mar 2025 - Jul 2025",
    },
    category: "Full-Stack",
    featured: true,
    coverImage: "/projects/rentify.png",
    gallery: ["/projects/rentify.png"],
    shortDescription: {
      es: "Sistema web para gestionar reservas y pagos de vehículos, desarrollado con metodología Scrum e integración de Mercado Pago para el procesamiento y seguimiento de transacciones.",
      en: "Web application for managing vehicle bookings and payments, developed using Scrum and integrating Mercado Pago for transaction processing and tracking.",
    },
    architectureDetails: {
      es: [
        "Backend en C# con ASP.NET Core, aplicando Clean Architecture y principios SOLID.",
        "Persistencia con SQL Server y Entity Framework Core (Code First), junto con un frontend desarrollado en HTML, CSS y JavaScript.",
        "Integración con Mercado Pago mediante Webhooks y un microservicio dedicado a la gestión y consistencia de los estados de pago.",
        "Documentación y pruebas de endpoints REST utilizando Swagger y Postman.",
      ],
      en: [
        "C# and ASP.NET Core backend applying Clean Architecture and SOLID principles.",
        "SQL Server persistence with Entity Framework Core (Code First), alongside a frontend built with HTML, CSS, and JavaScript.",
        "Mercado Pago integration through Webhooks and a dedicated microservice for payment state management and consistency.",
        "REST endpoint documentation and testing using Swagger and Postman.",
      ],
    },
    stack: [
      "C#",
      "ASP.NET Core",
      "SQL Server",
      "EF Core",
      "Mercado Pago",
      "JavaScript",
    ],
    repoUrl: "https://github.com/5digos-FD",
  },
  {
    id: "aprobacion-proyectos",
    title: "Aprobación de Proyectos",
    subtitle: {
      es: "API REST y Flujos de Propuestas con DDD",
      en: "Proposal Workflow REST API with DDD",
    },
    date: {
      es: "Mar 2025 - Jul 2025",
      en: "Mar 2025 - Jul 2025",
    },
    category: "Backend",
    featured: false,
    coverImage: "/projects/aprobacion-proyectos.png",
    gallery: [
      "/projects/aprobacion-proyectos.png",
      "/projects/aprobacion-proyectos-2.png",
    ],
    shortDescription: {
      es: "API REST en .NET para gestionar propuestas de proyectos, con flujos de aprobación, validaciones múltiples y control de transiciones de estado.",
      en: ".NET REST API for project proposal management, featuring approval workflows, multiple validations, and controlled state transitions.",
    },
    architectureDetails: {
      es: [
        "Arquitectura en capas (Domain, Application, Infrastructure y API), aplicando principios de Domain-Driven Design (DDD).",
        "Implementación de reglas de negocio mediante múltiples validadores y control de transiciones de estado.",
        "Frontend web para seguimiento de propuestas, documentación y pruebas de la API con Swagger y Postman, y control de versiones con Git.",
      ],
      en: [
        "Layered architecture (Domain, Application, Infrastructure, and API) applying Domain-Driven Design (DDD) principles.",
        "Business rules implemented through multiple validators and controlled state transitions.",
        "Web frontend for proposal tracking, API documentation and testing with Swagger and Postman, and version control with Git.",
      ],
    },
    stack: ["C#", ".NET", "DDD", "REST API", "Swagger", "Postman"],
    repoUrl: "https://github.com/FebdiaK/AprobacionProyectos-TP3-Frontend",
  },
  {
    id: "cuerpo-sano",
    title: "Cuerpo Sano",
    subtitle: {
      es: "Sistema de Gestión para Gimnasios",
      en: "Gym Management Web System",
    },
    date: {
      es: "Sep 2025 - Nov 2025",
      en: "Sep 2025 - Nov 2025",
    },
    category: "Full-Stack",
    featured: false,
    coverImage: "/projects/cuerpo-sano.png",
    gallery: ["/projects/cuerpo-sano.png", "/projects/cuerpo-sano2.png"],
    shortDescription: {
      es: "Sistema web para la gestión integral de gimnasios, incluyendo administración de socios, pagos, clases y reportes operativos.",
      en: "Web-based gym management system covering member administration, payments, classes, and operational reporting.",
    },
    architectureDetails: {
      es: [
        "Backend con C# y .NET Core aplicando Clean Architecture, principios SOLID y patrón Repository.",
        "Diseño y gestión de base de datos con SQL Server y Entity Framework Core.",
        "Frontend dinámico desarrollado con HTML, CSS y JavaScript.",
      ],
      en: [
        "C# and .NET Core backend applying Clean Architecture, SOLID principles, and the Repository pattern.",
        "Relational database design and management with SQL Server and Entity Framework Core.",
        "Dynamic frontend built with HTML, CSS, and JavaScript.",
      ],
    },
    stack: [
      "C#",
      ".NET Core",
      "SQL Server",
      "EF Core",
      "HTML/CSS",
      "JavaScript",
    ],
    repoUrl: "https://github.com/febdiak/cuerpo-sano",
    demoUrl: "https://febdiak.github.io/Cuerpo-Sano/",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: {
      es: "Lenguajes & Frameworks",
      en: "Languages & Frameworks",
    },
    items: [
      "C#",
      ".NET",
      "Kotlin",
      "React",
      "JavaScript",
      "Node.js",
      "Tailwind CSS",
    ],
  },
  {
    category: {
      es: "Bases de Datos & Persistencia",
      en: "Databases & Persistence",
    },
    items: [
      "SQL Server",
      "PostgreSQL",
      "MySQL",
         'SQLite',
      "MongoDB",
      "Cassandra",
      "Entity Framework Core",
    ],
  },
  {
    category: {
      es: "Arquitectura & desarrollo de software",
      en: "Architecture & Software Engineering",
    },
    items: [
      "Clean Architecture",
      "DDD",
      "SOLID",
      "REST API",
      "MVVM",
    ],
  },
  {
    category: {
      es: "Herramientas & Entorno",
      en: "Tools & Environment",
    },
    items: [
      "Git",
      "GitHub",
      "Docker",
      "Linux",
      "Postman",
      "Swagger",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: "Universidad Nacional Arturo Jauretche (UNAJ)",
    degree: {
      es: "Ingeniería en Informática (a 3 materias de graduación)",
      en: "B.Sc. in Computer Engineering (3 courses remaining)",
    },
    period: {
      es: "Mar 2024 - Actualidad",
      en: "Mar 2024 - Present",
    },
    details: {
      es: "Título intermedio: Analista Programador (Promedio: 8,11 / 10). Bases en algoritmos, sistemas operativos, redes, bases de datos y seguridad informática.",
      en: "Intermediate degree: Programming Analyst (GPA: 8.11 / 10). Strong foundation in algorithms, OS, networking, databases, and cybersecurity.",
    },
  },
  {
    institution: "Université de Technologie de Troyes (Francia)",
    degree: {
      es: "Beca de Movilidad ARFITEC",
      en: "ARFITEC International Exchange Scholarship",
    },
    period: {
      es: "Ene 2023 - Jun 2023",
      en: "Jan 2023 - Jun 2023",
    },
    details: {
      es: "Cursos de ingeniería y tecnologías aplicadas en entorno internacional (Troyes, Francia).",
      en: "Applied engineering and technology coursework in an international environment (Troyes, France).",
    },
  },
  {
    institution: "Universidad Nacional Arturo Jauretche (UNAJ)",
    degree: {
      es: "Ingeniería Electromecánica",
      en: "B.Sc. in Electromechanical Engineering",
    },
    period: {
      es: "Feb 2018 - Actualidad",
      en: "Feb 2018 - Present",
    },
  },
];

export const COURSES: CourseItem[] = [];

export const UI_TEXT = {
  nav: {
    about: { es: "Sobre mí", en: "About" },
    projects: { es: "Proyectos", en: "Projects" },
    stack: { es: "Stack", en: "Stack" },
    education: { es: "Formación", en: "Education" },
    contact: { es: "Contacto", en: "Contact" },
    allProjects: { es: "Todos los proyectos", en: "All projects" },
    downloadCv: { es: "Descargar CV", en: "Download CV" },
  },
  hero: {
    copyEmail: { es: "Copiar email", en: "Copy email" },
    copiedEmail: { es: "Email copiado", en: "Email copied" },
  },
  projectsSection: {
    featuredTitle: { es: "Proyectos Destacados", en: "Featured Projects" },
    featuredSubtitle: {
      es: "Selección de proyectos representativos en escritorio, móvil y full-stack.",
      en: "Selected desktop, mobile, and full-stack engineering projects.",
    },
    allTitle: { es: "Todos los Proyectos", en: "All Projects" },
    allSubtitle: {
      es: "Catálogo completo de proyectos desarrollados.",
      en: "Complete catalog of built projects.",
    },
    viewAll: { es: "Ver más proyectos", en: "View more projects" },
    backHome: { es: "Volver al inicio", en: "Back to home" },
    viewArchitecture: { es: "Ver arquitectura", en: "View architecture" },
    code: { es: "Código", en: "Code" },
    demo: { es: "Demo", en: "Demo" },
    searchPlaceholder: {
      es: "Buscar por nombre o tecnología (ej. .NET, Kotlin)...",
      en: "Search by name or tech (e.g. .NET, Kotlin)...",
    },
    categories: {
      Todos: { es: "Todos", en: "All" },
      "Full-Stack": { es: "Full-Stack", en: "Full-Stack" },
      Mobile: { es: "Mobile", en: "Mobile" },
      Backend: { es: "Backend", en: "Backend" },
      Desktop: { es: "Desktop", en: "Desktop" },
    } as Record<
      "Todos" | "Full-Stack" | "Mobile" | "Backend" | "Desktop",
      { es: string; en: string }
    >,
  },
  modal: {
    archTitle: {
      es: "Arquitectura y decisiones técnicas",
      en: "Architecture & technical decisions",
    },
    repoBtn: { es: "Ver repositorio", en: "View repository" },
    demoBtn: { es: "Ver demo", en: "View demo" },
  },
  stackSection: {
    title: { es: "Stack Técnico", en: "Technical Stack" },
  },
  educationSection: {
    title: { es: "Formación Académica", en: "Education" },
    coursesTitle: {
      es: "Cursos y Certificaciones",
      en: "Courses & Certifications",
    },
  },
  contactSection: {
    title: { es: "Contacto", en: "Contact" },
    subtitle: {
  es: '¿Tenés una propuesta laboral, un proyecto o simplemente querés conversar sobre tecnología? Escribime.',
  en: 'Have a job opportunity, a project, or just want to talk about technology? Feel free to reach out.',
},
    nameLabel: { es: "Nombre", en: "Name" },
    namePlaceholder: { es: "Tu nombre", en: "Your name" },
    emailLabel: { es: "Email", en: "Email" },
    emailPlaceholder: { es: "tu@email.com", en: "you@email.com" },
    messageLabel: { es: "Mensaje", en: "Message" },
    messagePlaceholder: {
      es: "Contame sobre la propuesta, rol o proyecto...",
      en: "Tell me about the role, opportunity, or project...",
    },
    sendBtn: { es: "Enviar mensaje", en: "Send message" },
    sendingBtn: { es: "Enviando...", en: "Sending..." },
    sentSuccess: {
      es: "Mensaje enviado. ¡Gracias por escribir!",
      en: "Message sent. Thanks for reaching out!",
    },
    sentError: {
      es: "No se pudo enviar el formulario. Podés escribirme directo por email.",
      en: "Could not send the form. You can email me directly instead.",
    },
  },
} as const;

export function t(obj: { es: string; en: string }, lang: Lang): string {
  return obj[lang];
}
