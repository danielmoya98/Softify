// src/config/site.ts

export const siteConfig = {
    name: 'Softify',
    tagline: 'Software que no duerme.',
    description: 'Agencia de software en Bolivia. Diseñamos y programamos apps, sistemas a medida, webs y marcas para empresas.',
    url: 'https://softify.onrender.com',
    contact: {
        phone: '59177483910',
        formattedPhone: '+591 77483910',
        email: 'softifybo@gmail.com'
    },
    social: {
        github: 'https://github.com/danielmoya98',
        instagram: 'https://www.instagram.com/softifybo/',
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
    { servicio: 'Cobros QR', incluye: 'Cobro con el QR de tu banco y registro del pago en tu sistema', desde: null, preset: 'qr' },
    { servicio: 'Web o landing', incluye: 'Diseño, desarrollo y conexión con tu WhatsApp', desde: null, preset: 'web' },
    { servicio: 'Sistema a medida', incluye: 'Caja, inventario, facturación o lo que necesites', desde: null, preset: 'pos' },
];

export type ServiceKey = 'sistemas' | 'web' | 'marca' | 'mantenimiento' | 'consultoria';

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
    { key: 'sistemas', label: 'App o sistema a medida', hint: 'Paneles, inventario, reservas, apps móviles', priceRange: null, match: ['sistema', 'app', 'móvil', 'movil', 'pos', 'erp', 'mobile', 'pago', 'qr', 'whatsapp', 'bot'] },
    { key: 'web', label: 'Web o landing', hint: 'Una web rápida que explica lo que haces y trae clientes', priceRange: null, match: ['web', 'landing', 'saas'] },
    { key: 'marca', label: 'Identidad de marca', hint: 'Logo, manual y piezas listas para usar', priceRange: null, match: ['marca', 'logo', 'branding'] },
    { key: 'mantenimiento', label: 'Mantenimiento', hint: 'Respaldos, mejoras y soporte de lo que ya tienes', priceRange: null, match: ['mantenimiento', 'soporte'] },
    { key: 'consultoria', label: 'Todavía no lo sé', hint: 'Cuéntanos el problema y te proponemos la solución', priceRange: null, match: ['consultor', 'auditor'] },
];
