// src/data/projects.ts

export interface ProjectMetric {
    value: string;
    label: string;
}

export interface ProjectFeature {
    title: string;
    desc: string;
}

export interface ProjectTestimonial {
    quote: string;
    author: string;
    role: string;
}

export interface Project {
    id: string;
    title: string;
    category: string;
    client: string;
    year: string;
    description: string;
    image: string;
    tags: string[];
    metricBadge: string;
    metricsGrid: ProjectMetric[];
    problem: string;
    solution: string;
    features: ProjectFeature[];
    testimonial?: ProjectTestimonial;
}

export const projects: Project[] = [
    {
        id: "fintech-dashboard",
        title: "Fintech Banking Core",
        category: "Banking & Finance",
        client: "NeoBank Corp",
        year: "2024",
        metricBadge: "Latencia <50ms • $5M+ Procesados",
        description: "Plataforma de gestión de activos de alta velocidad procesando más de $5M USD diarios con latencia cero.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
        tags: ["React 19", "Golang", "AWS Serverless", "gRPC", "WebSockets"],
        metricsGrid: [
            { value: "< 50ms", label: "Latencia de Respuesta (Antes 4s)" },
            { value: "$5M+", label: "Procesamiento Diario Garantizado" },
            { value: "99.99%", label: "Disponibilidad SLA de Servidores" }
        ],
        problem: "El cliente operaba con hojas de cálculo descentralizadas y una latencia de 4 segundos en la generación de reportes, lo que ocasionaba pérdidas operativas del 12% anual y riesgos críticos de compliance.",
        solution: "Diseñamos una arquitectura basada en eventos (Event-Driven) con Go y gRPC para reducir la latencia a <50ms. Integramos un dashboard en React con WebSockets para visualización de activos en tiempo real.",
        features: [
            { title: "Real-time Sockets", desc: "Actualización de activos cada 100ms vía WSS." },
            { title: "Role-Based Access", desc: "Sistema RBAC granular para traders y auditores." },
            { title: "Automated Reporting", desc: "Generación batch de PDFs regulatorios cada cierre de mercado." },
            { title: "Dark/Light Mode", desc: "Interfaz adaptativa para reducir fatiga visual en traders." }
        ],
        testimonial: {
            quote: "La latencia bajó de 4s a 50ms. Softify no solo escribió código, redefinieron nuestra infraestructura financiera.",
            author: "Carlos M.",
            role: "CTO @ NeoBank"
        }
    },

    {
        id: "ecommerce-ai",
        title: "ShopAI Retail Engine",
        category: "Mobile & AI",
        client: "FashionNova Ltd",
        year: "2023",
        metricBadge: "+240% Conversión • Carga en 0.2s",
        description: "Personalización de compras mediante algoritmos predictivos e integración de pago en 1-clic.",
        image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=2070&auto=format&fit=crop",
        tags: ["Flutter", "Python", "TensorFlow", "Apple Pay", "Stripe API"],
        metricsGrid: [
            { value: "+ 240%", label: "Aumento en Tasa de Conversión" },
            { value: "0.2s", label: "Tiempo de Carga en Móvil" },
            { value: "50,000+", label: "Productos Recomendados x Seg" }
        ],
        problem: "La tasa de conversión en móvil estaba estancada en el 1.2%. Los usuarios abandonaban la app por la dificultad de encontrar productos relevantes entre un catálogo de 50,000 items.",
        solution: "Desarrollamos una App nativa en Flutter integrada con un motor de recomendación en Python (TensorFlow). El sistema analiza el comportamiento del usuario en tiempo real para sugerir outfits completos.",
        features: [
            { title: "AI Recommendations", desc: "Motor predictivo basado en historial de navegación." },
            { title: "Visual Search", desc: "Búsqueda de productos subiendo fotos de la galería." },
            { title: "1-Click Checkout", desc: "Integración con Apple Pay y Google Pay." },
            { title: "Offline Mode", desc: "Navegación de catálogo sin conexión a internet." }
        ],
        testimonial: {
            quote: "Multiplicamos las ventas móviles por 3 en el primer trimestre tras el lanzamiento de Softify.",
            author: "Mariana S.",
            role: "Head of Digital @ FashionNova"
        }
    },

    {
        id: "crypto-exchange",
        title: "DeFi DEX Protocol",
        category: "Web3 & Blockchain",
        client: "Polygon DAO",
        year: "2024",
        metricBadge: "-99% Gas Fees • 0% Custodia",
        description: "Exchange descentralizado con auditoría de seguridad militar y comisiones de gas prácticamente nulas.",
        image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2070&auto=format&fit=crop",
        tags: ["Solidity", "Web3.js", "Polygon L2", "Smart Contracts"],
        metricsGrid: [
            { value: "- 99%", label: "Ahorro en Comisiones de Gas" },
            { value: "100%", label: "Custodia Descentralizada" },
            { value: "$12M+", label: "Volumen Semanal Operado" }
        ],
        problem: "Los usuarios desconfiaban de los CEX (Exchanges Centralizados) tras la caída de FTX, pero encontraban los DEX actuales difíciles de usar y con comisiones (gas fees) impagables.",
        solution: "Creamos un DEX sobre la red Polygon (Layer 2) para reducir costos en un 99%. Diseñamos una interfaz tipo 'CEX' familiar para el usuario pero con custodia 100% descentralizada mediante Smart Contracts auditados.",
        features: [
            { title: "Gasless Swaps", desc: "Meta-transacciones para operar sin pagar gas." },
            { title: "Audited Contracts", desc: "Certificación de seguridad por CertiK y OpenZeppelin." },
            { title: "Liquidity Farming", desc: "APR dinámico calculado en tiempo real." },
            { title: "Wallet Connect", desc: "Soporte para MetaMask, WalletConnect y Ledger." }
        ],
        testimonial: {
            quote: "La interfaz más limpia de DeFi. Softify logró que lo complejo parezca simple.",
            author: "Elena R.",
            role: "Product Lead @ Polygon"
        }
    },

    {
        id: "saas-logistics",
        title: "Logistics Fleet Core",
        category: "SaaS Enterprise",
        client: "Global Cargo",
        year: "2023",
        metricBadge: "-30% Costos • 500+ Camiones",
        description: "Sistema inteligente de orquestación de rutas en tiempo real reduciendo costos operativos un 30%.",
        image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop",
        tags: ["Python", "FastAPI", "Docker", "MQTT Telemetry"],
        metricsGrid: [
            { value: "- 30%", label: "Reducción de Costos Operativos" },
            { value: "500+", label: "Vehículos Monitoreados en Vivo" },
            { value: "100%", label: "Re-cálculo de Rutas en Tiempo Real" }
        ],
        problem: "La flota de 500 camiones recorría un 20% de kilómetros innecesarios debido a una planificación manual, elevando los costos de combustible y mantenimiento.",
        solution: "Implementamos un algoritmo de optimización de rutas (Traveling Salesman Problem modificado) en Python. El sistema recalcula rutas en tiempo real considerando tráfico y accidentes.",
        features: [
            { title: "Route Algo", desc: "Algoritmo genético propio para optimización NP-Hard." },
            { title: "Live Tracking", desc: "Ingesta de telemetría GPS vía MQTT." },
            { title: "Fleet API", desc: "API RESTful para integración con ERPs (SAP/Oracle)." },
            { title: "Predictive Maint", desc: "Alertas de mantenimiento basadas en kilometraje." }
        ],
        testimonial: {
            quote: "Ahorramos más de $400,000 USD en combustible en los primeros 6 meses.",
            author: "Ricardo V.",
            role: "VP de Logística @ Global Cargo"
        }
    },

    {
        id: "healthtech-platform",
        title: "TeleMed Pro Platform",
        category: "HealthTech & Security",
        client: "HealthCare+ Group",
        year: "2024",
        metricBadge: "Normativa HIPAA • Encriptación AES-256",
        description: "Plataforma de telemedicina con llamadas de ultrabaja latencia y recetas digitales firmadas.",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop",
        tags: ["Next.js", "Supabase", "WebRTC P2P", "AES-256"],
        metricsGrid: [
            { value: "100%", label: "Cumplimiento Normativo HIPAA" },
            { value: "4.9 / 5", label: "Satisfacción Médica y Pacientes" },
            { value: "0.1s", label: "Establecimiento de Llamada HD" }
        ],
        problem: "Los médicos usaban herramientas genéricas (Zoom/WhatsApp) inseguras para consultas, violando normativas de privacidad (HIPAA) y desconectando la historia clínica del video.",
        solution: "Plataforma web integrada donde la videollamada (WebRTC) ocurre dentro del expediente médico. Grabación encriptada, chat seguro y recetas digitales firmadas en blockchain.",
        features: [
            { title: "HD Video", desc: "Streaming P2P de baja latencia con WebRTC." },
            { title: "HIPAA Compliant", desc: "Encriptación AES-256 en reposo y tránsito." },
            { title: "Digital Prescriptions", desc: "Firma electrónica verificable." },
            { title: "Calendar Sync", desc: "Sincronización bidireccional con Google/Outlook." }
        ],
        testimonial: {
            quote: "La tranquilidad de tener todo el historial médico encriptado durante la llamada es incalculable.",
            author: "Dra. Sofía L.",
            role: "Directora Médica @ HealthCare+"
        }
    }
];