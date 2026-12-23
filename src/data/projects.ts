// src/data/projects.ts
// Proyectos que se muestran en la vitrina con mockups (laptop, tablet y celular).
//
// Biblioverso es un proyecto real de Softify. Los demás son EJEMPLOS pensados para el
// mercado boliviano: reemplázalos por tus proyectos reales.
//
// Para usar capturas reales en los mockups, agrega `screens` con rutas a imágenes en /public:
//   screens: { desktop: '/proyectos/biblioverso-desktop.webp', tablet: '...', mobile: '...' }
// Tamaños recomendados: desktop 1440×900, tablet 1024×768, mobile 390×844.
// Sin `screens`, el mockup dibuja una interfaz animada a partir de `ui`.

export interface ProjectMetric { value: string; label: string; }
export interface ProjectFeature { title: string; desc: string; }
export interface ProjectTestimonial { quote: string; author: string; role: string; }

export interface ProjectUI {
    /** Qué dibuja la pantalla del celular */
    mobile: 'chat' | 'list';
    appName: string;
    kpis: { label: string; value: string }[];
    /** 12 valores entre 0 y 100 para el gráfico de barras */
    bars: number[];
    chartLabel: string;
    rows: { label: string; value: string; tag?: string }[];
    nav: string[];
    chat?: { from: 'in' | 'out'; text: string }[];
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
    /** Color de acento del proyecto en la vitrina */
    accent: string;
    /** Color del texto sobre el acento */
    accentInk: string;
    ui: ProjectUI;
    screens?: { desktop?: string; tablet?: string; mobile?: string };
    isExample?: boolean;
}

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?q=80&w=1600&auto=format&fit=crop`;

export const projects: Project[] = [
    {
        id: 'biblioverso',
        title: 'Biblioverso',
        category: 'Biblioteca digital',
        client: 'Biblioverso',
        year: '2025',
        metricBadge: '12.873 libros · préstamos y reservas en línea',
        description: 'Plataforma para administrar una biblioteca completa: catálogo, clientes, préstamos, reservas y avisos automáticos.',
        image: unsplash('1522202176988-66273c2fd55f'),
        tags: ['Dashboard', 'Gestión de clientes', 'Préstamos', 'Notificaciones'],
        metricsGrid: [
            { value: '12.873', label: 'Libros en catálogo' },
            { value: '342', label: 'Préstamos activos' },
            { value: '97', label: 'Reservas por mes' },
        ],
        problem: 'El control de libros, préstamos y reservas se llevaba en planillas. Era difícil saber qué estaba disponible, quién debía devolver qué y cuándo.',
        solution: 'Construimos un panel central con el estado del stock en tiempo real, la ficha de cada cliente, el flujo completo de préstamos y reservas, y avisos automáticos de devolución.',
        features: [
            { title: 'Dashboard', desc: 'Métricas del día: libros en préstamo, reservas y devoluciones pendientes.' },
            { title: 'Gestión de clientes', desc: 'Historial de cada lector, sus préstamos y su estado.' },
            { title: 'Préstamos y reservas', desc: 'Todo el ciclo del libro, de la reserva a la devolución.' },
            { title: 'Notificaciones', desc: 'Avisos sobre stock y fechas de devolución.' },
        ],
        accent: '#f6b800',
        accentInk: '#0a0a0a',
        ui: {
            mobile: 'list',
            appName: 'Biblioverso',
            nav: ['Dashboard', 'Clientes', 'Libros', 'Préstamos', 'Reservas', 'Reportes'],
            kpis: [
                { label: 'Libros en catálogo', value: '12.873' },
                { label: 'Préstamos activos', value: '342' },
                { label: 'Reservas del mes', value: '97' },
            ],
            bars: [30, 95, 55, 72, 60, 48, 66, 82, 70, 58, 76, 88],
            chartLabel: 'Reservas mensuales',
            rows: [
                { label: 'Cien años de soledad', value: 'Devuelve hoy', tag: 'Préstamo' },
                { label: 'Raza de bronce', value: '3 en espera', tag: 'Reserva' },
                { label: 'Juan de la Rosa', value: 'Disponible', tag: 'Stock' },
                { label: 'El principito', value: 'Vence mañana', tag: 'Préstamo' },
            ],
        },
    },
    {
        id: 'pedidobot',
        title: 'PedidoBot',
        category: 'Bot de IA para WhatsApp',
        client: 'Cadena de pastelerías (ejemplo)',
        year: '2025',
        metricBadge: 'Pedidos y cobros por WhatsApp, 24/7',
        description: 'Un asistente de IA que atiende por WhatsApp, toma pedidos, cobra con QR y los pasa a cocina sin que nadie escriba nada.',
        image: unsplash('1556742049-0cfed4f6a45d'),
        tags: ['WhatsApp Business API', 'IA', 'Cobro QR', 'Panel de pedidos'],
        metricsGrid: [
            { value: '24/7', label: 'Atención sin pausa' },
            { value: '< 1 min', label: 'Del mensaje al pedido pagado' },
            { value: '3', label: 'Sucursales conectadas' },
        ],
        problem: 'Los pedidos llegaban por WhatsApp a celulares personales. De noche nadie respondía y los mensajes se perdían entre conversaciones.',
        solution: 'Un bot de IA entrenado con el menú y los precios responde, arma el pedido, envía el QR de pago y lo registra en un panel que ve cada sucursal.',
        features: [
            { title: 'Respuestas con IA', desc: 'Entiende mensajes escritos como los escribe la gente.' },
            { title: 'Cobro con QR', desc: 'El pago se confirma solo y el pedido pasa a preparación.' },
            { title: 'Panel por sucursal', desc: 'Cada local ve sus pedidos y horarios de entrega.' },
            { title: 'Derivación a humano', desc: 'Si el caso es especial, el chat pasa a una persona.' },
        ],
        accent: '#d7ff3a',
        accentInk: '#0a0a0a',
        ui: {
            mobile: 'chat',
            appName: 'PedidoBot',
            nav: ['Pedidos', 'Conversaciones', 'Menú', 'Sucursales', 'Pagos'],
            kpis: [
                { label: 'Pedidos hoy', value: '128' },
                { label: 'Cobrado con QR', value: 'Bs 9.640' },
                { label: 'Atendidos por IA', value: '92%' },
            ],
            bars: [20, 35, 28, 50, 64, 58, 80, 72, 90, 84, 66, 74],
            chartLabel: 'Pedidos por hora',
            rows: [
                { label: 'Pedido #1042 · Torta grande', value: 'Bs 200', tag: 'Pagado' },
                { label: 'Pedido #1041 · Docena de salteñas', value: 'Bs 96', tag: 'Pagado' },
                { label: 'Pedido #1040 · Cupcakes x12', value: 'Bs 150', tag: 'En camino' },
                { label: 'Pedido #1039 · Torta mediana', value: 'Bs 140', tag: 'Entregado' },
            ],
            chat: [
                { from: 'in', text: '¿Tienen torta de chocolate para mañana?' },
                { from: 'out', text: '¡Sí! La grande para 15 personas cuesta Bs 180. ¿Envío o recojo?' },
                { from: 'in', text: 'Envío porfa' },
                { from: 'out', text: 'Listo, total Bs 200. Te paso el QR 👇' },
            ],
        },
        isExample: true,
    },
    {
        id: 'cobrascolar',
        title: 'CobraEscolar',
        category: 'Cobros QR',
        client: 'Unidad educativa (ejemplo)',
        year: '2025',
        metricBadge: 'Pensiones cobradas con QR y conciliadas solas',
        description: 'Cobro de pensiones escolares con QR: cada familia recibe su código, paga desde su banco y el colegio ve todo conciliado al instante.',
        image: unsplash('1531482615713-2afd69097998'),
        tags: ['Cobro QR', 'Conciliación automática', 'Recordatorios', 'Reportes'],
        metricsGrid: [
            { value: '1.200', label: 'Familias con QR propio' },
            { value: '0', label: 'Planillas para conciliar' },
            { value: 'Al día', label: 'Estado de cada pensión' },
        ],
        problem: 'Secretaría revisaba extractos bancarios a mano para saber quién había pagado. Los recibos se hacían uno por uno.',
        solution: 'Cada pensión genera un QR único. Al pagar, el sistema concilia el depósito, emite el recibo y avisa por WhatsApp a la familia.',
        features: [
            { title: 'QR por pensión', desc: 'Un código por mes y por estudiante.' },
            { title: 'Conciliación automática', desc: 'Cada pago se asigna solo a su pensión.' },
            { title: 'Recordatorios', desc: 'Avisos amables antes del vencimiento.' },
            { title: 'Reportes', desc: 'Morosidad por curso en un clic.' },
        ],
        accent: '#7aa2ff',
        accentInk: '#0a0a0a',
        ui: {
            mobile: 'list',
            appName: 'CobraEscolar',
            nav: ['Resumen', 'Familias', 'Pensiones', 'Pagos QR', 'Reportes'],
            kpis: [
                { label: 'Cobrado este mes', value: 'Bs 412.800' },
                { label: 'Pensiones al día', value: '94%' },
                { label: 'Pagos con QR', value: '1.146' },
            ],
            bars: [62, 70, 68, 75, 80, 78, 85, 88, 84, 90, 92, 94],
            chartLabel: 'Pensiones al día (%)',
            rows: [
                { label: 'Familia Rojas · 3ro B', value: 'Bs 380', tag: 'Pagado' },
                { label: 'Familia Quispe · 5to A', value: 'Bs 380', tag: 'Pagado' },
                { label: 'Familia Suárez · 1ro C', value: 'Bs 380', tag: 'Vence hoy' },
                { label: 'Familia Mamani · 6to A', value: 'Bs 380', tag: 'Pagado' },
            ],
        },
        isExample: true,
    },
    {
        id: 'botica-pos',
        title: 'Botica POS',
        category: 'POS y facturación en línea',
        client: 'Red de farmacias (ejemplo)',
        year: '2024',
        metricBadge: 'Ventas, inventario y facturación SIAT',
        description: 'Sistema de caja e inventario para farmacias, con facturación electrónica en línea y alertas de vencimiento de lotes.',
        image: unsplash('1556745757-8d76bdb6984b'),
        tags: ['POS', 'Inventario', 'Facturación en línea', 'App móvil'],
        metricsGrid: [
            { value: '4', label: 'Sucursales en un solo panel' },
            { value: '30 s', label: 'Por venta con factura' },
            { value: '0', label: 'Lotes vencidos en estante' },
        ],
        problem: 'Cada sucursal tenía su propio inventario en Excel. Se vencían productos sin aviso y facturar tomaba demasiado en hora pico.',
        solution: 'Un POS rápido conectado a un inventario central, con facturación electrónica integrada y alertas de lotes por vencer.',
        features: [
            { title: 'Caja rápida', desc: 'Búsqueda por nombre, código o principio activo.' },
            { title: 'Facturación en línea', desc: 'Factura electrónica emitida desde la misma venta.' },
            { title: 'Inventario central', desc: 'Stock de todas las sucursales en tiempo real.' },
            { title: 'Alertas de vencimiento', desc: 'Aviso de lotes por vencer con 60 días de margen.' },
        ],
        accent: '#ff7a59',
        accentInk: '#0a0a0a',
        ui: {
            mobile: 'list',
            appName: 'Botica POS',
            nav: ['Caja', 'Inventario', 'Facturas', 'Sucursales', 'Reportes'],
            kpis: [
                { label: 'Ventas hoy', value: 'Bs 18.230' },
                { label: 'Facturas emitidas', value: '412' },
                { label: 'Lotes por vencer', value: '7' },
            ],
            bars: [40, 52, 46, 60, 74, 68, 58, 62, 80, 86, 70, 64],
            chartLabel: 'Ventas por día',
            rows: [
                { label: 'Paracetamol 500 mg', value: '1.240 u.', tag: 'Stock' },
                { label: 'Amoxicilina 500 mg', value: 'Lote vence en 45 d', tag: 'Alerta' },
                { label: 'Ibuprofeno 400 mg', value: '860 u.', tag: 'Stock' },
                { label: 'Factura #00412', value: 'Bs 86,50', tag: 'Emitida' },
            ],
        },
        isExample: true,
    },
];
