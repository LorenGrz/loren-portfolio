import { Project } from "./project";

export const seedProjects = [
  new Project({
    id: "cubotimer",
    title: "CuboTimer",
    slug: "cubotimer",
    summary:
      "Resuelve tomar el tiempo al armar el cubo Rubik, de 2x2 a 7x7: se mantiene apretado medio segundo, se suelta y arranca. Muestra el scramble, las caras del cubo mezclado y los promedios ao5, ao12 y ao100 con la regla de la WCA. Se instala en el celular y anda sin conexión.",
    description:
      "App Next.js 16 con export estático en GitHub Pages, sin backend: los tiempos de cada cubo y la configuración viven en localStorage. El timer es una máquina de estados pura (reposo, apretado, listo, inspección, corriendo) con el reloj inyectado, testeada sin React. El scramble se aplica a un modelo de cubo NxN de stickers con posición y normal, que gira capas internas y dibuja las seis caras en cruz. Los promedios siguen la regla de la WCA: sacan el mejor y el peor, y más de un DNF da DNF. Casi sin texto en pantalla: el estado se lee por el color y el tamaño del número, con animaciones en CSS. Service worker escrito a mano, tests en Vitest y Testing Library.",
    stack: ["React/Next.js", "TypeScript", "Service Worker", "Vitest", "Testing Library", "pnpm"],
    githubUrl: "https://github.com/LorenGrz/CuboTimer",
    liveUrl: "https://lorengrz.github.io/landing-cubotimer/",
    status: "completed",
    featured: false,
    images: [
      {
        url: "/cubotimer-cover.jpg",
        alt: "Celular con CuboTimer en un 3x3: el scramble arriba, 12.41 en el centro y abajo la cruz del cubo mezclado con single, ao5 y ao12.",
      },
    ],
    createdAt: new Date("2026-12-17T00:00:00.000Z").toISOString(),
    updatedAt: new Date("2026-12-17T00:00:00.000Z").toISOString(),
  }),
  new Project({
    id: "anotadortruco",
    title: "Anotador de truco",
    slug: "anotadortruco",
    summary:
      "Resuelve llevar la cuenta en una partida de truco: anota con fósforos en cuadros de cinco, a 15 o a 30 con malas y buenas, y tiene el reglamento completo a mano. Se abre desde el link, se instala en el celular y anda sin conexión.",
    description:
      "App Next.js 16 con export estático en GitHub Pages, sin backend: la partida y la configuración viven en localStorage. Un service worker escrito a mano la deja instalable y usable sin conexión. La lógica de puntaje es pura y vive en lib/, separada de la UI en components/, con tests unitarios y de componentes en Vitest y Testing Library. El tamaño de los cuadros sale del alto que queda en pantalla, así una columna de 30 puntos entra entera en celulares chicos, y el diseño gira alrededor de los fósforos, con dos temas cálidos.",
    stack: ["React/Next.js", "TypeScript", "Service Worker", "Vitest", "Testing Library", "pnpm"],
    githubUrl: "https://github.com/LorenGrz/AnotadorTruco",
    liveUrl: "https://lorengrz.github.io/landing-anotadortruco/",
    status: "completed",
    featured: false,
    images: [
      {
        url: "/anotadortruco-cover.jpg",
        alt: "Celular con el Anotador de truco en el tema Papel: Nos 9, Ellos 6, los puntos anotados con fósforos en cuadrados de cinco.",
      },
    ],
    createdAt: new Date("2026-12-15T00:00:00.000Z").toISOString(),
    updatedAt: new Date("2026-12-15T00:00:00.000Z").toISOString(),
  }),
  new Project({
    id: "impostorgame",
    title: "ImpostorGame",
    slug: "impostorgame",
    summary:
      "Resuelve jugar al impostor en grupo con un solo celular: reparte la palabra en secreto pasando el teléfono, sortea quién arranca el debate, toma el tiempo y revela quién era. Sirve para grupos de 3 a 20, se instala y anda sin internet.",
    description:
      "App Next.js 16 (App Router, export estático) deployada en GitHub Pages con GitHub Actions. Todo corre en el cliente: la configuración y las palabras ya usadas viven en localStorage, sin backend. La lógica pura (ronda, mazo, timer, jugadores, storage y banco de palabras) está en lib/ y se testea con Vitest sin React; la UI tiene una pantalla por fase del juego, manejada por una unión discriminada. Un service worker escrito a mano la hace instalable y offline: como un export estático no puede listar sus archivos con hash de antemano, la página le pasa al service worker cada archivo que ya cargó, así que con una visita alcanza para jugar sin conexión. Más de mil palabras en 15 temáticas, que no se repiten hasta agotarlas.",
    stack: [
      "React/Next.js",
      "TypeScript",
      "Service Worker",
      "Vitest",
      "Testing Library",
      "pnpm",
      "GitHub Actions",
    ],
    githubUrl: "https://github.com/LorenGrz/ImpostorGame",
    liveUrl: "https://lorengrz.github.io/landing-impostorgame/",
    status: "completed",
    featured: false,
    images: [
      {
        url: "/impostorgame-cover.jpg",
        alt: "Celular con ImpostorGame mostrando la carta roja \"Sos el impostor\" con la pista Puerta.",
      },
    ],
    createdAt: new Date("2026-12-15T00:00:00.000Z").toISOString(),
    updatedAt: new Date("2026-12-15T00:00:00.000Z").toISOString(),
  }),
  new Project({
    id: "mecanografiagame",
    title: "MecanografiaGame",
    slug: "mecanografiagame",
    summary:
      "Resuelve practicar mecanografía en el teclado US-International, en español: 76 lecciones que presentan el teclado fila por fila, un modo de texto por tiempo o por palabras y la opción de pegar tu propio texto. Un teclado grande en pantalla marca la próxima tecla y las manos muestran qué dedo usar.",
    description:
      "App Next.js 16 (App Router, export estático) en GitHub Pages, deployada con GitHub Actions. Corre solo en el cliente: el progreso se guarda en localStorage. La lógica pura (motor, lecciones, palabras, mapa del teclado y storage) vive en lib/ y se testea con Vitest sin React; un solo hook, useTypingGame, maneja el estado de la UI. Las tildes con teclas muertas y la ñ con AltGr se resuelven con un input oculto y los eventos input y compositionend, sin decodificar códigos de tecla. Usa listas de palabras propias en vez de las de Monkeytype (GPL), y todo escala desde una sola unidad de tamaño para que el teclado y las manos entren siempre en pantalla.",
    stack: ["React/Next.js", "TypeScript", "Vitest", "Testing Library", "pnpm", "GitHub Actions"],
    githubUrl: "https://github.com/LorenGrz/MecanografiaGame",
    liveUrl: "https://lorengrz.github.io/landing-mecanografiagame/",
    status: "completed",
    featured: false,
    images: [
      {
        url: "/mecanografiagame-cover.jpg",
        alt: "MecanografiaGame en modo texto: una frase a medio tipear sobre el teclado en pantalla con la próxima tecla encendida y las manos guía.",
      },
    ],
    createdAt: new Date("2026-12-15T00:00:00.000Z").toISOString(),
    updatedAt: new Date("2026-12-15T00:00:00.000Z").toISOString(),
  }),
  new Project({
    id: "openruleta",
    title: "OpenRuleta",
    slug: "openruleta",
    summary:
      "Sorteos para eventos sin fricción: los asistentes se inscriben desde el celular y el operador sortea en pantalla grande. Lo presenté y operé en vivo en KCD, Ekoparty y Data Saturday LATAM Argentina 2026 (en este último, ~300 inscripciones simultáneas), con costo cero de infraestructura.",
    description:
      "Monorepo pnpm con dos apps Next.js 16 sobre una sola tabla de Supabase. apps/form es la parte pública (Next estático deployable en Vercel): usa la anon key, que por RLS solo puede INSERT en participants, con honeypot anti-bot e índice único por email que rechaza duplicados con 409. apps/ruleta es la rueda que se proyecta en el evento: usa la service_role key (SELECT/UPDATE/DELETE), así que corre local — o hosteada detrás de HTTP Basic Auth activado con una sola variable de entorno. Tres paquetes compartidos (config, core, ui): TODO lo configurable — nombre del evento, textos, reglas del campo de documento, sponsors, tiempos de la rueda, colores del confeti, columnas del CSV — vive en un único archivo. El ganador se saca del bombo con won_at y el premio del modal se pre-carga con el título del sorteo. Lo presenté y operé en vivo en KCD, Ekoparty y Data Saturday LATAM Argentina 2026 — en este último con ~300 asistentes inscribiéndose desde el celular en simultáneo —, todo sobre un proyecto de Supabase del plan gratuito.",
    stack: [
      "React/Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "pnpm workspaces",
    ],
    githubUrl: "https://github.com/LorenGrz/OpenRuleta",
    liveUrl: "https://lorengrz.github.io/landing-openruleta/",
    status: "completed",
    featured: true, // destacado en el CV
    images: [
      {
        url: "https://images.unsplash.com/photo-1625888791210-40ea41c1d0f3?auto=format&fit=crop&w=1200&q=80",
        alt: "Rueda de ruleta clásica de madera con fichas de casino al fondo.",
      },
    ],
    createdAt: new Date("2026-09-06T00:00:00.000Z").toISOString(),
    updatedAt: new Date("2026-09-06T00:00:00.000Z").toISOString(),
  }),
  new Project({
    id: "disfrazate",
    title: "Disfrazate",
    slug: "disfrazate",
    summary:
      "Resuelve el clásico de Halloween de no tener disfraz: busca uno en todas las tiendas del planeta (de mentira), te lleva a una búsqueda real de MercadoLibre y, con un botón, te muestra disfrazado con IA en situaciones absurdas a partir de una sola foto. Lo hice para el evento SIDEQUEST.",
    description:
      "App Next.js 16 con 60 disfraces en 8 categorías y un buscador con scraping actuado que linkea a búsquedas reales de MercadoLibre. El botón DISFRAZATE toma una foto y genera 4 imágenes en paralelo con FLUX.2 klein 4B, eligiendo entre 48 escenas y 6 estilos fotográficos. El modelo corre en un endpoint de SageMaker que cobra por hora, así que se prende solo para el evento, con un runbook y una prueba de humo contra producción. Si el disfraz buscado no existe, Nova Lite traduce y modera el texto, la misma GPU genera la foto de producto y el disfraz queda en Supabase. Las fotos de participantes solo se guardan con consentimiento, en un bucket privado.",
    stack: [
      "React/Next.js",
      "TypeScript",
      "Supabase",
      "AWS SageMaker",
      "FLUX.2",
      "Amazon Bedrock",
    ],
    githubUrl: "https://github.com/LorenGrz/Disfrazate",
    liveUrl: "https://lorengrz.github.io/landing-disfrazate/",
    repositoryNote: "La generación de imágenes usa una GPU que se prende solo para eventos.",
    status: "completed",
    featured: false,
    images: [
      {
        url: "/disfrazate-cover.jpg",
        alt: "Collage de disfraces del catálogo de Disfrazate con el nombre del proyecto sobre una franja roja.",
      },
    ],
    createdAt: new Date("2026-10-26T00:00:00.000Z").toISOString(),
    updatedAt: new Date("2026-10-31T00:00:00.000Z").toISOString(),
  }),
  new Project({
    id: "contentcreator",
    title: "ContentCreator",
    slug: "contentcreator",
    summary: "Resuelve la falta de tiempo para comunicar lo que hago: cada día lee mi actividad real y me propone borradores de tweets y posts de LinkedIn por Telegram. Yo apruebo, edito o descarto; nunca publica solo.",
    description:
      "Una función Lambda (FastAPI + Mangum) que una vez al día ingiere señales de fuentes reales: eventos de GitHub (commits, PRs, repos nuevos), Hacker News y, opcionalmente, tweets de cuentas seguidas vía un puente RSS de Nitter. Un modelo de Amazon Bedrock (Strands Agents SDK) redacta tweets cortos y, solo cuando una compuerta de significancia basada en reglas lo justifica, un post de LinkedIn. Todo se guarda en una única tabla de DynamoDB y se envía a Telegram con botones Aprobar / Descartar / Editar; editar abre un loop de reescritura conversacional. Si un borrador nace de un tweet de una cuenta seguida, propone un quote tweet con mi ángulo en vez de un post original. Publicar siempre es manual. Secretos en SSM Parameter Store, despliegue con AWS SAM, corrida diaria por EventBridge Scheduler. 63 tests unitarios.",
    stack: [
      "Python",
      "FastAPI",
      "AWS Lambda",
      "Amazon Bedrock",
      "Strands Agents",
      "DynamoDB",
      "AWS SAM",
      "EventBridge",
      "Telegram Bot API",
    ],
    githubUrl: "https://github.com/LorenGrz/ContentCreator",
    repositoryNote: "Bot personal: corre en mi cuenta de AWS, sin publicación automática.",
    status: "completed",
    featured: false,
    images: [
      {
        url: "/contentcreator.png",
        alt: "Conversación de Telegram con el bot: un borrador de tweet con botones Aprobar y Descartar.",
      },
    ],
    createdAt: new Date("2026-09-02T00:00:00.000Z").toISOString(),
    updatedAt: new Date("2026-09-02T00:00:00.000Z").toISOString(),
  }),
  new Project({
    id: "humandetector",
    title: "HumanDetector",
    slug: "humandetector",
    summary: "Instalación satírica para una antihackathon: un \"verificador de humanidad\" que pide gestos por cámara, escala los pedidos hasta lo absurdo y nunca aprueba. Visión por computadora en tiempo real puesta al servicio del humor.",
    description:
      "Verificador de humanidad para una antihackathon. El frontend (Next.js export estático) captura la cámara y la manda por WebSocket a un backend FastAPI que hace detección real de gestos con MediaPipe (parpadeo, giro de cabeza, inclinación, boca) y corre una máquina de estados de 10 pasos que escala la exigencia hasta pedidos absurdos. Backend contenerizado en EC2 (ya dado de baja) con Caddy y TLS automático de Let's Encrypt; imagen construida en AWS CodeBuild y publicada en ECR. Sin base de datos: todo el estado vive en memoria por conexión.",
    stack: [
      "Next.js",
      "TypeScript",
      "Python",
      "FastAPI",
      "MediaPipe",
      "WebSockets",
      "Docker",
      "AWS EC2",
      "AWS ECR",
      "Caddy",
    ],
    githubUrl: "https://github.com/LorenGrz/HumanDetector",
    liveUrl: "https://lorengrz.github.io/landing-humandetector/",
    repositoryNote: "App fuera de línea: el código está en GitHub.",
    status: "completed",
    featured: false,
    images: [
      {
        url: "/humandetector.png",
        alt: "Pantalla de inicio de HumanDetector con el mensaje \"¿Sos humano?\" y el botón Comenzar verificación.",
      },
    ],
    createdAt: new Date("2026-08-29T00:00:00.000Z").toISOString(),
    updatedAt: new Date("2026-08-29T00:00:00.000Z").toISOString(),
  }),
  new Project({
    id: "prioria",
    title: "Prioria",
    slug: "prioria",
    summary: "Filtra el ruido de las notificaciones: un agente de IA decide cuáles importan y las lee en voz alta, sin tener que mirar el teléfono. Aprende de cada respuesta del usuario y corre sobre infraestructura serverless de costo casi nulo.",
    description:
      "MVP Android-first construido con Expo (SDK 57) y React Native. Un agente serverless (Strands Agents SDK + Bedrock) analiza cada notificación según las preferencias y reglas del usuario y le asigna un score de prioridad. Las críticas se envían al widget vía FCM y se leen por voz con Amazon Polly (voces Lucía/Enrique). El usuario refuerza el modelo con feedback explícito (👍/👎), apertura desde el widget y conversación directa con el agente en la pantalla Entrenar. Backend 100% serverless AWS: SAM, Lambda (Node 24 + Python 3.13), API Gateway, Cognito, DynamoDB, SQS.",
    stack: [
      "React Native",
      "Expo",
      "NativeWind",
      "TypeScript",
      "AWS Lambda",
      "API Gateway",
      "Amazon Cognito",
      "DynamoDB",
      "Amazon Polly",
      "Strands Agents",
      "Amazon Bedrock",
      "AWS SAM",
      "Next.js",
    ],
    liveUrl: "https://lorengrz.github.io/landing-prioria/",
    status: "in_progress",
    featured: true, // destacado en el CV
    images: [
      {
        url: "/prioria-cover.jpg",
        alt: "Celular con Prioria mostrando la escucha activa, la última alerta crítica y el resumen del día.",
      },
    ],
    createdAt: new Date("2026-08-04T00:00:00.000Z").toISOString(),
    updatedAt: new Date("2026-08-04T00:00:00.000Z").toISOString(),
  }),
  new Project({
    id: "serverlessscanner",
    title: "ServerlessScanner",
    slug: "serverlessscanner",
    summary: "Ayuda a decidir qué partes de una arquitectura AWS conviene llevar a serverless: analiza la infraestructura existente, señala candidatos a migrar y estima el ahorro de costos.",
    description:
      "API en FastAPI que analiza templates de CloudFormation e identifica recursos (EC2, RDS, ECS, etc.) que pueden migrarse a Lambda, Aurora Serverless, DynamoDB y otros servicios serverless, estimando el ahorro de costos potencial.",
    stack: ["Python", "FastAPI", "AWS Lambda", "API Gateway", "AWS SAM"],
    githubUrl: "https://github.com/LorenGrz/ServerlessScanner",
    liveUrl: "https://lorengrz.github.io/landing-serverlessscanner/",
    status: "completed",
    featured: false,
    images: [
      {
        url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
        alt: "Diagrama de infraestructura en la nube, representando el análisis de arquitectura serverless.",
      },
    ],
    createdAt: new Date("2026-07-10T00:00:00.000Z").toISOString(),
    updatedAt: new Date("2026-07-10T00:00:00.000Z").toISOString(),
  }),
  new Project({
    id: "studyquest",
    title: "StudyQuest",
    slug: "studyquest",
    summary: "Convierte apuntes y PDFs en quizzes jugables con IA en minutos, ahorrando el armado manual de material de práctica, y permite estudiar en grupo compitiendo en salas en tiempo real.",
    description:
      "Frontend React 19 + Vite (Zustand, Tailwind, Socket.IO client) en GitHub Pages y API NestJS 11 en AWS Lightsail, con Docker y Caddy para TLS automático. Los apuntes (PDF/DOCX) pasan por un microservicio Python (MarkItDown) y un LLM genera el quiz detrás de un proveedor intercambiable: Amazon Bedrock por defecto (Nova Lite en el plan free, Claude Haiku en Pro), con Gemini, OpenAI y otros como alternativa. Persistencia híbrida: PostgreSQL con TypeORM para metadatos y resultados, DynamoDB con TTL para el contenido de los quizzes y S3 con URLs prefirmadas para archivos. Matchmaking, salas de estudio y chat en tiempo real sobre Socket.IO, y un study bot que responde con el historial del usuario como contexto. IAM de mínimo privilegio y backups a S3.",
    stack: [
      "React",
      "Node.js/NestJS",
      "Amazon Bedrock",
      "PostgreSQL",
      "DynamoDB",
      "Socket.IO",
      "TypeScript",
      "AWS S3",
      "AWS Lightsail",
      "Docker",
    ],
    githubUrl: "https://github.com/LorenGrz/StudyQuest",
    liveUrl: "https://lorengrz.github.io/landing-studyquest/",
    status: "in_progress",
    featured: true, // destacado en el CV
    images: [
      {
        url: "/studyquest-cover.jpg",
        alt: "Celular con StudyQuest mostrando Party Discovery: una sala de Redes de Computadoras para sumarse a estudiar.",
      },
    ],
    createdAt: new Date("2026-06-01T00:00:00.000Z").toISOString(),
    updatedAt: new Date("2026-06-01T00:00:00.000Z").toISOString(),
  }),
  new Project({
    id: "frauddetector",
    title: "FraudDetector",
    slug: "frauddetector",
    summary: "Detecta fraude bancario sobre 100k+ transacciones con ~35% menos falsas alarmas que un modelo único, gracias al consenso de 3 modelos de ML, y lo muestra en un dashboard que un analista no técnico puede leer.",
    description:
      "Procesa datasets de 100k+ transacciones bancarias para identificar clientes y operaciones sospechosas. Tres modelos de ML no supervisado (Isolation Forest, LOF, K-Means) analizan cada caso en paralelo: un cliente se marca como riesgo solo cuando ≥ 2 modelos coinciden, lo que reduce falsos positivos un ~35% frente a un modelo único. El dashboard interactivo (Plotly) muestra la distribución de riesgo por cliente, compara perfiles y permite inspeccionar transacciones individuales con scatter plots y boxplots. API REST con tiempos de respuesta de 110–150 ms por análisis de cliente y 40–60 ms por transacción.",
    stack: ["Python", "FastAPI", "scikit-learn", "SQLite", "SQLAlchemy", "Plotly", "Bootstrap"],
    githubUrl: "https://github.com/LorenGrz/FraudDetector",
    liveUrl: "https://lorengrz.github.io/landing-frauddetector/",
    status: "completed",
    featured: true, // destacado en el CV
    images: [
      {
        url: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
        alt: "Visualización de datos abstracta, representando analítica de detección de fraude.",
      },
    ],
    createdAt: new Date("2026-04-15T00:00:00.000Z").toISOString(),
    updatedAt: new Date("2026-04-15T00:00:00.000Z").toISOString(),
  }),
  new Project({
    id: "booklibre",
    title: "BookLibre",
    slug: "booklibre",
    summary: "Sistema de reserva y alquiler de libros hecho en equipo con flujo profesional de pull requests y revisiones, donde cada tipo de dato vive en la base que mejor le sirve para responder rápido.",
    description:
      "Sistema de reserva y alquiler usando React, TypeScript, Chakra UI, Kotlin, Spring Boot, Docker y persistencia políglota con PostgreSQL, MongoDB y Redis.",
    stack: [
      "React",
      "Kotlin",
      "Spring Boot",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "TypeScript",
      "Chakra UI",
      "Docker",
    ],
    githubUrl: "https://github.com/LorenGrz/BookLibre",
    liveUrl: "https://lorengrz.github.io/landing-booklibre/",
    repositoryNote: "Proyecto académico grupal — UNSAM.",
    status: "completed",
    featured: true, // destacado en el CV
    images: [
      {
        url: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1200&q=80",
        alt: "Estanterías de biblioteca, representando una plataforma de reserva de libros.",
      },
    ],
    createdAt: new Date("2026-02-01T00:00:00.000Z").toISOString(),
    updatedAt: new Date("2026-02-01T00:00:00.000Z").toISOString(),
  }),
  new Project({
    id: "algo-que-pedir",
    title: "Algo Que Pedir",
    slug: "algo-que-pedir",
    summary: "App de pedidos estilo PedidosYa hecha en equipo: gestión de productos, órdenes y usuarios, con arquitectura por capas y flujo de pull requests como en un equipo profesional.",
    description:
      "Proyecto académico grupal con frontends SPA, backend REST, arquitectura por capas, flujo de PRs en GitHub y Docker.",
    stack: ["React", "Svelte", "TypeScript", "Kotlin", "Spring Boot", "Docker"],
    githubUrl: "https://github.com/LorenGrz/AlgoQuePedir",
    repositoryNote: "Proyecto académico grupal — UNSAM.",
    status: "completed",
    featured: false,
    images: [
      {
        url: "https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&w=1200&q=80",
        alt: "Pantalla de pedido de comida representando una aplicación estilo PedidosYa.",
      },
    ],
    createdAt: new Date("2025-11-01T00:00:00.000Z").toISOString(),
    updatedAt: new Date("2025-11-01T00:00:00.000Z").toISOString(),
  }),
] as const;
