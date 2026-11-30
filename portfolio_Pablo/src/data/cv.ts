// Fuente única de datos del CV. Las páginas solo los presentan.
// Los valores entre corchetes son pendientes por completar.

export const profile = {
  name: 'Pablo Esquinas Cordero',
  role: 'Desarrollador Backend Junior',
  location: 'Madrid, España',
  summary:
    'Graduado en Ingeniería en Sistemas de Información por la Universidad de Alcalá, orientado al desarrollo backend. Durante 6 meses de prácticas en Acciona automaticé pruebas de regresión en Java (Appium, Cucumber) ejecutadas desde Jenkins, apoyé la monitorización de microservicios en AWS y trabajé con Git y Jira junto a equipos externos. En proyectos académicos y personales he programado en Python, Java y JavaScript (Node.js), he desarrollado APIs REST y he trabajado con bases de datos relacionales (PostgreSQL, MySQL).',
  email: 'pesquinascordero@gmail.com',
  phone: '+34 619 635 262',
  linkedin: 'https://www.linkedin.com/in/pablo-esquinas-cordero',
  github: 'https://github.com/pesquinascordero-it',
}

export const highlightedStack = [
  'Java',
  'Python',
  'PostgreSQL',
  'MySQL',
  'AWS',
  'Jenkins',
  'Node.js',
  'APIs REST',
]

export const skills = [
  { category: 'Lenguajes', items: ['Java', 'Python', 'SQL', 'JavaScript', 'C++'] },
  { category: 'Backend y APIs', items: ['Spring Boot', 'API REST', 'Java EE (Servlets)', 'GlassFish', 'Node.js'] },
  { category: 'Bases de datos', items: ['PostgreSQL', 'MySQL'] },
  { category: 'Cloud y DevOps', items: ['AWS', 'Jenkins (CI/CD)', 'Git', 'GitLab', 'Dynatrace', 'Linux', 'Caddy'] },
  { category: 'Testing', items: ['Appium', 'Cucumber', 'BrowserStack', 'pruebas funcionales', 'de regresión y de carga'] },
  { category: 'Frontend y móvil', items: ['React', 'Ionic', 'HTML', 'CSS'] },
  { category: 'Fundamentos', items: ['POO', 'programación funcional', 'estructuras de datos y algoritmos'] },
  { category: 'Organización', items: ['Jira', 'Confluence'] },
]

export const experience = [
  {
    role: 'Prácticas en QA y Desarrollo de Software',
    company: 'Acciona Tecnología y Servicios',
    type: 'Prácticas',
    period: 'Sep 2025 – Mar 2026',
    location: 'Madrid · Apps de reserva de puestos y parking (web, Android, iOS)',
    bullets: [
      'Automaticé pruebas de regresión en Java con Appium y Cucumber, ejecutadas mediante Jenkins y BrowserStack.',
      'Monitoricé microservicios en AWS, detectando incidencias en picos de demanda y comunicándolas al equipo responsable.',
      'Diseñé y ejecuté casos de prueba y regresiones en Jira, añadiendo logs en Java para diagnosticar fallos.',
      'Realicé cambios en el frontend (React, Ionic) mediante pull request en Git y publiqué versiones en App Store y Applivery.',
    ],
  },
]

export const education = [
  {
    title: 'Grado en Ingeniería en Sistemas de Información',
    institution: 'Universidad de Alcalá (UAH)',
    period: '2021 – 2026',
    detail: 'Graduado en 2026.',
  },
]

export const languages = [
  { name: 'Español', level: 'nativo' },
  { name: 'Inglés', level: 'B2' },
]

export interface CvProject {
  title: string
  tools: string[]
  type: 'Personal' | 'Académico'
  bullets: string[]
  repo?: string
  demo?: string
  slug?: string
}

export const cvProjects: CvProject[] = [
  {
    title: 'API REST de venta de entradas',
    tools: ['Java', 'Spring Boot', 'Maven'],
    type: 'Personal',
    bullets: [
      'API REST con Spring Boot (JSON, POST/GET, códigos HTTP 201/409) que demuestra la inyección de dependencias y los ciclos de vida de los beans (singleton, request, prototype).',
      'Control de concurrencia con synchronized para evitar la sobreventa.',
    ],
    repo: 'https://github.com/pesquinascordero-it/venta-entradas-spring',
    slug: 'venta-entradas-spring',
  },
  {
    title: 'API REST de biblioteca',
    tools: ['JavaScript', 'Node.js', 'HTML', 'CSS'],
    type: 'Personal',
    bullets: [
      'API REST en Node.js para gestionar los libros de una biblioteca: crear, consultar, editar y borrar.',
      'Con filtros, búsqueda, ordenación, paginación y validación de datos, conectada a una página web.',
      'Desplegada en un VPS Linux con Caddy (HTTPS), systemd y un script de despliegue en Bash.',
    ],
    repo: 'https://github.com/pesquinascordero-it/biblioteca-api',
    demo: 'https://biblioteca.pabloesquinas.es',
    slug: 'biblioteca-api',
  },
  {
    title: 'Portfolio personal',
    tools: ['React', 'TypeScript', 'Node.js', 'Express', 'Caddy'],
    type: 'Personal',
    bullets: [
      'Web en React y TypeScript con API propia en Node.js para el formulario de contacto, desplegada en mi VPS.',
    ],
    repo: 'https://github.com/pesquinascordero-it/portfolio_pablo',
    slug: 'portfolio-personal',
  },
  {
    title: 'TFG: Machine Learning para identificar la vía ALT en datos genómicos tumorales',
    tools: ['Python', 'pandas', 'scikit-learn', 'XGBoost', 'LightGBM', 'Optuna', 'SHAP', 'TabPFN'],
    type: 'Académico',
    bullets: [
      'Analicé con Python datos clínicos y genómicos de 4.535 pacientes y comparé distintos modelos de Machine Learning para predecir la actividad ALT en tumores.',
    ],
    repo: 'https://github.com/pesquinascordero-it/tfg-machine-learning-alt',
    slug: 'tfg-machine-learning-alt',
  },
  {
    title: 'Escáner de exposición IoT',
    tools: ['Python', 'Shodan API', 'Telegram Bot API', 'ML'],
    type: 'Académico',
    bullets: [
      'Servicio en Python que consulta la API de Shodan, clasifica el riesgo de dispositivos IoT expuestos con un modelo de ML y notifica por Telegram; incluye honeypot y dashboard.',
    ],
  },
  {
    title: 'Rastreador forense de wallets blockchain',
    tools: ['Python', 'APIs on-chain', 'Telegram Bot API'],
    type: 'Académico',
    bullets: [
      'Servicio que integra APIs on-chain en tiempo real para rastrear wallets sospechosas en varias blockchains y generar informes forenses automáticos.',
    ],
  },
  {
    title: 'Crawler de Dark Web con alertas',
    tools: ['Python', 'Tor', 'regex', 'Telegram Bot API'],
    type: 'Académico',
    bullets: [
      'Crawler que enruta tráfico por Tor, extrae dominios .onion con regex y envía alertas automáticas al móvil.',
    ],
  },
]
