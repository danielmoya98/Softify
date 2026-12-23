// src/data/testimonials.ts
// IMPORTANTE: reemplaza estos textos por testimonios reales (con permiso del cliente).
// Un testimonio con nombre, cargo y empresa verificables convence; uno genérico resta confianza.

export interface Testimonial {
    text: string;
    author: string;
    role: string;
}

export const testimonials: Testimonial[] = [
    {
        text: "Implementar el bot de IA en WhatsApp aumentó la conversión un 40%. Ahora respondemos al instante, también fuera de horario.",
        author: "Ana Ruiz",
        role: "CMO, MarketBo",
    },
    {
        text: "Softify transformó nuestra infraestructura legacy. La velocidad de entrega superó lo que esperábamos.",
        author: "Carlos Mendez",
        role: "CTO, FinBolivia",
    },
    {
        text: "Su arquitectura serverless nos ahorró miles en costos de servidores. El soporte después del lanzamiento fue impecable.",
        author: "David Kim",
        role: "Founder, StarTech",
    },
    {
        text: "La seguridad del sistema de cobros era nuestra mayor preocupación. La resolvieron desde el diseño.",
        author: "Miguel Arce",
        role: "CISO, SecureBank",
    },
    {
        text: "Automatizaron procesos que nos tomaban horas cada día, en tiempo récord.",
        author: "Roberto Gil",
        role: "Operaciones, Logistics",
    },
    {
        text: "Tenemos un panel en tiempo real de todo el negocio. Rápido, estable y fácil de usar para el equipo.",
        author: "Sofia Paz",
        role: "Datos, BigData",
    },
];
