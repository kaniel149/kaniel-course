import { Translations } from './types';

export const es: Translations = {
  lang: 'es',
  dir: 'ltr',
  fontFamily: 'font-inter',

  // Access page
  accessTitle: 'Tu Primer Asistente IA',
  accessSubtitle: 'Ingresa tu codigo de acceso para comenzar',
  accessPlaceholder: 'Ingresa codigo de acceso...',
  accessButton: 'Entrar al Curso',
  accessError: 'Codigo de acceso invalido. Intenta de nuevo.',
  accessNoCode: 'No tienes codigo de acceso?',
  accessGetCode: 'Consigue uno aqui',
  courseName: 'Tu Primer Asistente IA',

  // Dashboard
  welcomeMessage: 'Bienvenido al Curso!',
  progressLabel: 'Progreso General',
  progressComplete: 'Completado',
  lessonsTitle: 'Lecciones',
  lessonLabel: 'Leccion',
  minutesLabel: 'min',
  lockedLabel: 'Bloqueada',
  availableLabel: 'Disponible',
  completedLabel: 'Completada',
  continueLabel: 'Continuar',
  startLabel: 'Comenzar',
  reviewLabel: 'Repasar',

  // Lesson viewer
  markComplete: 'Marcar como Completada',
  markedComplete: 'Leccion Completada!',
  previousLesson: 'Leccion Anterior',
  nextLesson: 'Siguiente Leccion',
  lessonOf: 'de',
  videoComingSoon: 'El video estara disponible pronto',
  watchLesson: 'Ver Leccion',

  // Completion
  congratsTitle: 'Completaste el Curso!',
  congratsSubtitle: 'Excelente trabajo! Diste el primer paso hacia una vida con IA',
  certificateTitle: 'Certificado de Finalizacion',
  certificateSubtitle: 'Tu Primer Asistente IA',
  certificateName: 'Nombre Completo',
  certificateDate: 'Fecha de Finalizacion',
  certificateSignature: 'KANIEL TORDJMAN',
  downloadCertificate: 'Descargar Certificado',
  enterYourName: 'Ingresa tu nombre completo...',
  completedOn: 'Completado el',
  whatYouLearned: 'Lo que Aprendiste',
  learnedItems: [
    'Que es la IA y por que ahora es el momento de empezar',
    'Como instalar y configurar Claude en tu computadora',
    'Como hablar con la IA y obtener respuestas precisas',
    'Como construir un asistente IA personal que te ahorra horas al dia',
    'La hoja de ruta completa para escalar tus asistentes IA',
  ],
  nextStepsTitle: 'Que sigue?',
  joinBootcamp: 'Unite al Bootcamp (4 semanas de guia personal)',
  rateCourse: 'Califica el Curso',
  shareInstagram: 'Compartir en Instagram',

  // Resources
  resourcesTitle: 'Recursos',
  resourcesSubtitle: 'Materiales descargables para cada leccion',
  downloadButton: 'Descargar',
  bonusLabel: 'Bonus',
  bonusTitle: '50 Prompts de IA para Negocios',
  bonusDescription: 'Una coleccion de 50 prompts listos para usar en negocios - emails, analisis, planificacion, marketing y mas',

  // Navigation
  navDashboard: 'Panel',
  navResources: 'Recursos',
  navLogout: 'Salir',

  // Lessons
  lessons: [
    {
      id: 1,
      icon: '🧠',
      title: 'Por que necesitas un asistente IA',
      duration: '4 min',
      durationMinutes: 4,
      description: 'Entendiendo la revolucion IA y por que ahora es el momento',
      longDescription: 'En esta leccion vas a entender por que la IA no es solo moda - es una herramienta que esta cambiando como la gente trabaja y maneja su vida. Escucha mi historia, y ve exactamente lo que un asistente IA puede hacer por ti.',
    },
    {
      id: 2,
      icon: '💬',
      title: 'Instalar Claude en tu computadora',
      duration: '7 min',
      durationMinutes: 7,
      description: 'Instalacion paso a paso de Claude IA en tu computadora',
      longDescription: 'Vamos a instalar Claude de dos formas: por la web claude.ai para conversaciones rapidas, y por Claude Code directamente en tu computadora - ahi es donde pasa la magia de verdad. Mac y Windows, paso a paso.',
    },
    {
      id: 3,
      icon: '🤖',
      title: 'Como hablar con Claude y obtener respuestas precisas',
      duration: '6 min',
      durationMinutes: 6,
      description: 'La formula para hacer las preguntas correctas + el truco que nadie ensena',
      longDescription: 'La mayoria de la gente usa la IA como Google - y eso desperdicia el 90% del potencial. Vas a aprender la formula correcta de Prompting y el truco de CLAUDE.md que convierte a Claude de herramienta a asistente personal que te conoce.',
    },
    {
      id: 4,
      icon: '⚡',
      title: 'Construye tu primer asistente',
      duration: '10 min',
      durationMinutes: 10,
      description: 'Construccion de un asistente IA funcional - manana, fitness o negocios',
      longDescription: 'La mejor parte. Construimos juntos un asistente IA funcional: Asistente de manana (noticias + agenda + tareas), Asistente fitness (entrenamientos + nutricion), o Asistente de negocios (emails + tareas + organizacion). Elige uno y lo construimos juntos.',
    },
    {
      id: 5,
      icon: '🚀',
      title: 'De aca en adelante - Escalar',
      duration: '3 min',
      durationMinutes: 3,
      description: 'La hoja de ruta completa para mas asistentes y una vida con IA',
      longDescription: 'Construiste un asistente? Excelente. Pero esto es solo el comienzo. Mira el mapa completo: asistentes personales, de negocios y familiares que puedes construir. Cada asistente que agregas = otros 30-60 minutos ahorrados por dia.',
    },
  ],

  // Resources
  resources: [
    {
      lessonId: 1,
      title: 'Glosario de IA',
      description: 'Todos los terminos que necesitas conocer - IA, LLM, Prompt, Agent y mas. En lenguaje simple.',
      icon: '📖',
      filename: 'ai-glossary-es.pdf',
    },
    {
      lessonId: 2,
      title: 'Guia de Instalacion de Claude',
      description: 'Guia visual paso a paso para instalacion en Mac y Windows. Con capturas de pantalla.',
      icon: '🔧',
      filename: 'claude-install-guide-es.pdf',
    },
    {
      lessonId: 3,
      title: 'Pack de Plantillas de Asistentes',
      description: '3 plantillas CLAUDE.md listas: Asistente de manana, Fitness y Negocios. Solo llena tus datos.',
      icon: '📦',
      filename: 'agent-templates-es.zip',
    },
    {
      lessonId: 4,
      title: 'Cheat Sheet de Automatizaciones',
      description: '20 automatizaciones que puedes construir con Claude hoy. Con ejemplos e instrucciones precisas.',
      icon: '⚡',
      filename: 'automation-cheatsheet-es.pdf',
    },
    {
      lessonId: 5,
      title: 'Coleccion de Prompts Avanzados',
      description: '30 prompts avanzados para uso diario - negocios, personal y aprendizaje.',
      icon: '🎯',
      filename: 'advanced-prompts-es.pdf',
    },
  ],
};
