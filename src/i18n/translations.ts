// src/i18n/translations.ts

export type Language = 'es' | 'en';

export const translations = {
    // NAVBAR
    'nav.inicio': { es: 'Inicio', en: 'Home' },
    'nav.servicios': { es: 'Servicios', en: 'Services' },
    'nav.porque': { es: 'Por qué Nosotros', en: 'Why Us' },
    'nav.portafolio': { es: 'Portafolio', en: 'Portfolio' },
    'nav.contacto': { es: 'Contacto', en: 'Contact' },
    'nav.cta': { es: 'Iniciar Proyecto', en: 'Start Project' },

    // HERO
    'hero.badge': { es: 'Agencia de Ingeniería de Software • Next-Gen Tech', en: 'Software Engineering Agency • Next-Gen Tech' },
    'hero.title1': { es: 'El Futuro del Software.', en: 'The Future of Software.' },
    'hero.title2': { es: 'Desarrollado Hoy.', en: 'Engineered Today.' },
    'hero.subtitle': { es: 'En Softify potenciamos empresas con soluciones tecnológicas de próxima generación. Desde arquitectura Cloud hasta Inteligencia Artificial, diseñamos tu éxito digital.', en: 'At Softify we power enterprises with next-generation tech solutions. From Cloud architecture to Artificial Intelligence, we design your digital success.' },
    'hero.ctaPrimary': { es: 'RESERVAR CONSULTORÍA', en: 'BOOK A CONSULTATION' },
    'hero.ctaSecondary': { es: 'Ver Portafolio', en: 'View Portfolio' },

    // SERVICES
    'services.badge': { es: 'Soluciones de Alto Impacto', en: 'High Impact Solutions' },
    'services.title1': { es: 'Nuestros', en: 'Our' },
    'services.title2': { es: 'Servicios', en: 'Services' },
    'services.subtitle': { es: 'Desarrollo enfocado en resultados comerciales inmediatos y automatización total.', en: 'Development focused on immediate commercial results and total automation.' },

    // SERVICE CARDS
    'service.s1.title': { es: 'Bots de IA & WhatsApp Business API', en: 'AI Bots & WhatsApp Business API' },
    'service.s1.desc': { es: 'Automatización completa de ventas y soporte por WhatsApp. Integración con agentes de IA (OpenAI / Gemini) entrenados con la información de tu empresa para calificar prospectos, responder consultas y agendar citas 24/7.', en: 'Complete sales & support automation via WhatsApp. Integration with AI agents (OpenAI / Gemini) trained on your company data to qualify leads, answer inquiries and schedule appointments 24/7.' },
    
    'service.s2.title': { es: 'Pasarelas de Pago & Cobros QR', en: 'Payment Gateways & QR Checkout' },
    'service.s2.desc': { es: 'Integración de cobros mediante Códigos QR instantáneos, Stripe, tarjetas y bancas locales. Notificaciones inmediatas en tiempo real y conciliación automatizada.', en: 'Instant QR code checkout integration, Stripe, credit cards and local banks. Real-time instant notifications and automated reconciliation.' },
    
    'service.s3.title': { es: 'Plataformas Web, Landings & SaaS', en: 'Web Ecosystems, Landings & SaaS' },
    'service.s3.desc': { es: 'Desarrollo de sitios web y landings de conversión extrema (Astro 7 & Next.js). Velocidad de carga en 0.2 segundos, optimización para ventas y SEO de élite.', en: 'High-conversion websites and landings built with Astro 7 & Next.js. 0.2s load speeds, sales optimization and elite SEO.' },
    
    'service.s4.title': { es: 'Sistemas Móvil & Escritorio (POS / ERP)', en: 'Mobile & Desktop Systems (POS / ERP)' },
    'service.s4.desc': { es: 'Software a medida para iOS, Android, Windows y macOS. Sistemas de control de inventario, cajas registradoras, facturación y gestión operativa de negocios.', en: 'Custom software for iOS, Android, Windows and macOS. Inventory control systems, POS cash registers, invoicing and ERP operations.' },

    // WHY US
    'whyus.badge': { es: 'Diferencial Competitivo', en: 'Competitive Advantage' },
    'whyus.title1': { es: '¿Por qué', en: 'Why' },
    'whyus.subtitle': { es: 'Compara cómo abordamos el desarrollo de software frente a los modelos tradicionales. Cero burocracia, máxima ingeniería.', en: 'Compare how we approach software development versus traditional models. Zero bureaucracy, maximum engineering.' },
    'whyus.thFeature': { es: 'Característica', en: 'Feature' },
    'whyus.thSoftify': { es: '⚡ Softify Engineering', en: '⚡ Softify Engineering' },
    'whyus.thAgency': { es: 'Agencias Tradicionales', en: 'Traditional Agencies' },
    'whyus.thFreelancer': { es: 'Freelancers', en: 'Freelancers' },

    // PROCESS
    'process.title1': { es: 'De la idea.', en: 'From idea.' },
    'process.title2': { es: 'Al producto.', en: 'To product.' },
    'process.subtitle': { es: 'De la idea al código en 4 fases sincronizadas. Un proceso diseñado para acelerar decisiones y entregar software robusto.', en: 'From idea to code in 4 synchronized phases. A process designed to accelerate decisions and deliver robust software.' },
    'process.step1': { es: 'Descubrimiento', en: 'Discovery' },
    'process.step1desc': { es: 'Entendemos tu negocio, objetivos y necesidades antes de escribir una sola línea de código.', en: 'We understand your business, goals and needs before writing a single line of code.' },
    'process.step2': { es: 'Diseño & UX', en: 'Design & UX' },
    'process.step2desc': { es: 'Transformamos la idea en una experiencia clara, moderna y diseñada para convertir.', en: 'We transform the idea into a clear, modern experience designed to convert.' },
    'process.step3': { es: 'Desarrollo', en: 'Development' },
    'process.step3desc': { es: 'Construimos con arquitectura sólida, código mantenible y tecnología preparada para crecer.', en: 'We build with solid architecture, maintainable code and scalable technology.' },
    'process.step4': { es: 'Deploy', en: 'Deployment' },
    'process.step4desc': { es: 'Publicamos, monitorizamos y dejamos tu producto preparado para producción.', en: 'We launch, monitor and prepare your product for production.' },

    // PROJECTS
    'projects.badge': { es: 'Casos de Éxito', en: 'Featured Case Studies' },
    'projects.title1': { es: 'Casos de', en: 'Case' },
    'projects.title2': { es: 'Éxito', en: 'Studies' },

    // MODAL
    'modal.challenge': { es: 'El Desafío', en: 'The Challenge' },
    'modal.solution': { es: 'Nuestra Solución', en: 'Our Solution' },
    'modal.features': { es: 'Características Destacadas', en: 'Featured Capabilities' },
    'modal.cta': { es: 'Quiero un proyecto similar', en: 'I want a similar project' },

    // TESTIMONIALS
    'testimonials.title1': { es: 'Opiniones de', en: 'Client' },
    'testimonials.title2': { es: 'Nuestros Clientes', en: 'Testimonials' },
    'testimonials.subtitle': { es: 'Lo que dicen líderes tecnológicos sobre construir el futuro con Softify.', en: 'What tech leaders say about building the future with Softify.' },

    // FAQ
    'faq.title': { es: 'Preguntas Frecuentes', en: 'Frequently Asked Questions' },

    // CTA SECTION
    'cta.badge': { es: 'Disponibilidad Limitada Q3/Q4', en: 'Limited Availability Q3/Q4' },
    'cta.title1': { es: '¿Listo para', en: 'Ready to' },
    'cta.title2': { es: 'Escalar tu Visión?', en: 'Scale Your Vision?' },
    'cta.subtitle': { es: 'Agenda una sesión de consultoría técnica estratégica. Sin vendedores. Solo ingenieros resolviendo problemas reales.', en: 'Schedule a strategic technical consultation. No sales reps. Just senior engineers solving real business problems.' },
    'cta.btn': { es: 'RESERVAR CONSULTORÍA', en: 'BOOK A CONSULTATION' },

    // CHAT WIDGET
    'chat.tooltip': { es: '¿En qué podemos ayudarte?', en: 'How can we help you?' },
    'chat.title': { es: 'Asistente IA Softify', en: 'Softify AI Assistant' },
    'chat.subtitle': { es: 'Respuesta instantánea 24/7', en: 'Instant response 24/7' },
    'chat.placeholder': { es: 'Escribe tu consulta...', en: 'Type your message...' }
};
