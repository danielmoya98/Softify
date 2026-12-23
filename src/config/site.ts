// src/config/site.ts

export const siteConfig = {
    name: 'Softify',
    tagline: 'Software que no duerme.',
    description: 'Agencia de ingeniería y desarrollo de software premium. Soluciones tecnológicas de próxima generación: Bots de IA, WhatsApp Business API, Pasarelas de Pago QR, Cloud y Plataformas a medida.',
    url: 'https://softify.dev',
    contact: {
        phone: '59177483910',
        formattedPhone: '+591 77483910',
        email: 'contact@softify.dev'
    },
    social: {
        github: 'https://github.com/danielmoya98'
    },

    // Texto del aviso en la sección final. Mantenlo verdadero y actualizado.
    availability: 'Agenda abierta para nuevos proyectos',

    // Opcional: URL que recibe cada lead del cotizador como JSON (POST) antes de
    // abrir WhatsApp. Sirve Make, Zapier, n8n, Formspree, Google Apps Script, etc.
    // Vacío = solo se abre WhatsApp (el lead no queda guardado en ningún otro lado).
    leadWebhook: '',
};

// Precios «desde» de la sección Precios, en bolivianos. Mientras `desde` sea null se muestra
// «Según alcance». Escribe el número (ej. 3500) y la web muestra «desde Bs 3.500».
export const precios: { servicio: string; incluye: string; desde: number | null; preset: string }[] = [
    { servicio: 'Bot para WhatsApp', incluye: 'Responde, toma pedidos y pasa el chat a una persona', desde: null, preset: 'whatsapp' },
    { servicio: 'Cobros QR', incluye: 'Pago confirmado y conciliado en tu sistema', desde: null, preset: 'qr' },
    { servicio: 'Web o landing', incluye: 'Diseño, desarrollo y conexión con tu WhatsApp', desde: null, preset: 'web' },
    { servicio: 'Sistema a medida', incluye: 'Caja, inventario, facturación o lo que necesites', desde: null, preset: 'pos' },
];

export type ServiceKey = 'bots' | 'pagos' | 'web' | 'sistemas' | 'consultoria';

export interface QuoteService {
    key: ServiceKey;
    label: string;
    hint: string;
    // Rango orientativo que se muestra en el último paso del cotizador.
    // null = no se muestra precio, solo "te enviamos una cotización".
    // Rellena con tus precios reales, por ejemplo: { from: 800, to: 2500, currency: 'USD' }
    priceRange: { from: number; to: number; currency: string } | null;
    // Palabras que, si aparecen en data-service-preset, preseleccionan este servicio.
    match: string[];
}

export const quoteServices: QuoteService[] = [
    {
        key: 'bots',
        label: 'Bot de IA para WhatsApp',
        hint: 'Responde, califica clientes y agenda por ti',
        priceRange: null,
        match: ['whatsapp', 'bot'],
    },
    {
        key: 'pagos',
        label: 'Cobros QR y pasarela de pago',
        hint: 'Cobra en línea y concilia sin planillas',
        priceRange: null,
        match: ['pago', 'qr', 'cobro', 'payment'],
    },
    {
        key: 'web',
        label: 'Web, landing o SaaS',
        hint: 'Una web rápida que trae clientes',
        priceRange: null,
        match: ['web', 'landing', 'saas'],
    },
    {
        key: 'sistemas',
        label: 'App móvil o sistema POS / ERP',
        hint: 'Inventario, caja, facturación, operaciones',
        priceRange: null,
        match: ['móvil', 'movil', 'pos', 'erp', 'escritorio', 'mobile'],
    },
    {
        key: 'consultoria',
        label: 'Todavía no lo sé',
        hint: 'Cuéntanos el problema y te proponemos la solución',
        priceRange: null,
        match: ['consultor', 'auditor'],
    },
];
