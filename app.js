// ============================================================================
// CONFIGURACIÓN DE SUPABASE
// Reemplaza estos dos valores con los de tu proyecto en Supabase:
// ============================================================================
const SUPABASE_URL = 'https://fbgbevukkjauwqghxpxg.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_aoIL7W7otUWDbkusWQfZJg_gG41HXE0';

// Credenciales simples para identificar acceso de Administrador vs Turista
const ADMIN_CREDENTIALS = {
    user: 'admin',
    pass: 'canete360'
};

let supabaseClient = null;
let usandoModoDemo = false;
let rolActual = 'cliente';

if (SUPABASE_URL.includes('TU_PROYECTO_ID') || SUPABASE_ANON_KEY.includes('TU_CLAVE')) {
    usandoModoDemo = true;
    document.getElementById('configAlert').classList.remove('hidden');
} else {
    supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}

// ============================================================================
// MATRIZ REALISTA DE TIEMPOS DE TRASLADO ENTRE DISTRITOS DE CAÑETE (MINUTOS)
// 1: Lunahuaná | 2: San Vicente | 3: Cerro Azul | 4: Imperial | 5: Pacarán
// 6: Zúñiga    | 7: Asia        | 8: Mala       | 9: Chilca
// ============================================================================
const TIEMPOS_TRASLADO_MINUTOS = {
    '1-1': 15, // Dentro de Lunahuaná (ej. Incahuasi <-> Catapalla/Río)
    '1-2': 50, // Lunahuaná <-> San Vicente (~40 km)
    '1-3': 65, // Lunahuaná <-> Cerro Azul (~52 km)
    '1-4': 40, // Lunahuaná <-> Imperial (~33 km)
    '1-5': 25, // Lunahuaná <-> Pacarán (~17 km valle arriba)
    '1-6': 35, // Lunahuaná <-> Zúñiga (~25 km valle arriba)
    '1-7': 85, // Lunahuaná <-> Asia (~75 km, 1h 25m)
    '1-8': 95, // Lunahuaná <-> Mala (~88 km, 1h 35m)
    '1-9': 115,// Lunahuaná <-> Chilca (~110 km, 1h 55m)

    '2-2': 15, // Dentro de San Vicente
    '2-3': 20, // San Vicente <-> Cerro Azul (~14 km)
    '2-4': 12, // San Vicente <-> Imperial (~7 km)
    '2-5': 65, // San Vicente <-> Pacarán (~55 km)
    '2-6': 75, // San Vicente <-> Zúñiga (~63 km)
    '2-7': 45, // San Vicente <-> Asia (~45 km)
    '2-8': 55, // San Vicente <-> Mala (~58 km)
    '2-9': 75, // San Vicente <-> Chilca (~80 km, 1h 15m)

    '3-3': 10, // Dentro de Cerro Azul
    '3-4': 25, // Cerro Azul <-> Imperial (~19 km)
    '3-5': 80, // Cerro Azul <-> Pacarán (~68 km)
    '3-6': 90, // Cerro Azul <-> Zúñiga (~76 km)
    '3-7': 35, // Cerro Azul <-> Asia (~33 km)
    '3-8': 45, // Cerro Azul <-> Mala (~46 km)
    '3-9': 65, // Cerro Azul <-> Chilca (~68 km)

    '4-4': 10, // Dentro de Imperial
    '4-5': 55, // Imperial <-> Pacarán (~48 km)
    '4-6': 65, // Imperial <-> Zúñiga (~56 km)
    '4-7': 50, // Imperial <-> Asia (~50 km)
    '4-8': 60, // Imperial <-> Mala (~63 km)
    '4-9': 80, // Imperial <-> Chilca (~85 km)

    '5-5': 10, // Dentro de Pacarán
    '5-6': 15, // Pacarán <-> Zúñiga (~9 km)
    '5-7': 100,// Pacarán <-> Asia (~90 km, 1h 40m)
    '5-8': 110,// Pacarán <-> Mala (~103 km, 1h 50m)
    '5-9': 130,// Pacarán <-> Chilca (~125 km, 2h 10m)

    '6-6': 10, // Dentro de Zúñiga
    '6-7': 110,// Zúñiga <-> Asia
    '6-8': 120,// Zúñiga <-> Mala
    '6-9': 140,// Zúñiga <-> Chilca

    '7-7': 10, // Dentro de Asia
    '7-8': 18, // Asia <-> Mala (~14 km)
    '7-9': 35, // Asia <-> Chilca (~35 km)

    '8-8': 12, // Dentro de Mala
    '8-9': 22, // Mala <-> Chilca (~22 km)

    '9-9': 12  // Dentro de Chilca
};

function calcularMinutosEntreAtractivos(atrOrigen, atrDestino, extraTuristicoMin) {
    if (!atrOrigen || !atrDestino) return 30;
    const d1 = Number(atrOrigen.id_distrito);
    const d2 = Number(atrDestino.id_distrito);
    const baseMin = TIEMPOS_TRASLADO_MINUTOS[`${d1}-${d2}`] ?? TIEMPOS_TRASLADO_MINUTOS[`${d2}-${d1}`] ?? 45;
    return baseMin + extraTuristicoMin;
}

function formatearMinutos(mins) {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    if (h === 0) return `${m} min`;
    if (m === 0) return `${h} hr${h > 1 ? 's' : ''}`;
    return `${h}h ${m}m`;
}

// ============================================================================
// DATOS PRECARGADOS COMPLETOS
// ============================================================================
let distritosData = [
    { id_distrito: 1, nombre: 'Lunahuaná' },
    { id_distrito: 2, nombre: 'San Vicente de Cañete' },
    { id_distrito: 3, nombre: 'Cerro Azul' },
    { id_distrito: 4, nombre: 'Imperial' },
    { id_distrito: 5, nombre: 'Pacarán' },
    { id_distrito: 6, nombre: 'Zúñiga' },
    { id_distrito: 7, nombre: 'Asia' },
    { id_distrito: 8, nombre: 'Mala' },
    { id_distrito: 9, nombre: 'Chilca' }
];

let categoriasData = [
    { id_categoria: 1, nombre: 'Aventura y Deportes' },
    { id_categoria: 2, nombre: 'Cultura e Historia' },
    { id_categoria: 3, nombre: 'Naturaleza y Paisaje' },
    { id_categoria: 4, nombre: 'Enoturismo y Gastronomía' },
    { id_categoria: 5, nombre: 'Playas y Balnearios' }
];

let atractivosData = [
    {
        id_atractivo: 1, id_distrito: 1, id_categoria: 1,
        nombre: 'Río Cañete - Canotaje y Kayak',
        descripcion: 'Descenso lleno de adrenalina por rápidos de nivel II a IV rodeados de bosques ribereños y frutales del valle.',
        horario_atencion: '08:30 AM - 04:30 PM',
        recomendaciones: 'Llevar ropa de cambio, calzado sujeto al pie y bloqueador solar.',
        direccion: 'Carretera Cañete - Yauyos Km 38, Lunahuaná',
        costo_entrada: 45.00, tiempo_estimado_hrs: 2.0,
        imagen_url: 'https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&w=800&q=80',
        distrito: { nombre: 'Lunahuaná' }, categoria: { nombre: 'Aventura y Deportes' }
    },
    {
        id_atractivo: 2, id_distrito: 1, id_categoria: 2,
        nombre: 'Complejo Arqueológico Incahuasi',
        descripcion: 'Imponente centro administrativo, religioso y militar inca construido en piedra y barro en el siglo XV.',
        horario_atencion: '08:00 AM - 05:00 PM',
        recomendaciones: 'Usar gorro, zapatillas de caminata y llevar agua hidratante.',
        direccion: 'Anexo Paullo, Km 29.5, Lunahuaná',
        costo_entrada: 10.00, tiempo_estimado_hrs: 1.5,
        imagen_url: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=800&q=80',
        distrito: { nombre: 'Lunahuaná' }, categoria: { nombre: 'Cultura e Historia' }
    },
    {
        id_atractivo: 3, id_distrito: 1, id_categoria: 4,
        nombre: 'Bodega Vitivinícola Reina de Lunahuaná',
        descripcion: 'Recorrido guiado por antiguos lagares coloniales con cata gratuita de piscos puros, acholados y vinos.',
        horario_atencion: '09:00 AM - 06:00 PM',
        recomendaciones: 'Ideal para visitar después del almuerzo; degustación incluida.',
        direccion: 'Anexo Catapalla Km 41, Lunahuaná',
        costo_entrada: 15.00, tiempo_estimado_hrs: 1.0,
        imagen_url: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=800&q=80',
        distrito: { nombre: 'Lunahuaná' }, categoria: { nombre: 'Enoturismo y Gastronomía' }
    },
    {
        id_atractivo: 4, id_distrito: 1, id_categoria: 1,
        nombre: 'Puente Colgante de Catapalla y Canopy',
        descripcion: 'Cruce peatonal histórico sobre el río Cañete acompañado de un circuito de tirolesa aérea de 450 metros.',
        horario_atencion: '09:00 AM - 05:00 PM',
        recomendaciones: 'Apto para familias; peso máximo en canopy 100 kg.',
        direccion: 'Anexo Catapalla, Lunahuaná',
        costo_entrada: 35.00, tiempo_estimado_hrs: 1.5,
        imagen_url: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?auto=format&fit=crop&w=800&q=80',
        distrito: { nombre: 'Lunahuaná' }, categoria: { nombre: 'Aventura y Deportes' }
    },
    {
        id_atractivo: 5, id_distrito: 3, id_categoria: 5,
        nombre: 'Muelle y Playa de Cerro Azul',
        descripcion: 'Muelle centenario de madera con vista privilegiada al océano Pacífico, ideal para surf, pesca y atardeceres.',
        horario_atencion: '06:00 AM - 08:00 PM',
        recomendaciones: 'Visitar entre las 4:30 PM y 6:00 PM para disfrutar la puesta de sol.',
        direccion: 'Malecón José Olaya s/n, Cerro Azul',
        costo_entrada: 5.00, tiempo_estimado_hrs: 2.0,
        imagen_url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
        distrito: { nombre: 'Cerro Azul' }, categoria: { nombre: 'Playas y Balnearios' }
    },
    {
        id_atractivo: 6, id_distrito: 2, id_categoria: 2,
        nombre: 'Castillo Unanue',
        descripcion: 'Majestuosa casona histórica del siglo XIX de estilo neogótico europeo con jardines y túneles subterráneos.',
        horario_atencion: '09:00 AM - 04:30 PM',
        recomendaciones: 'Consultar disponibilidad de guía local en la puerta principal.',
        direccion: 'Panamericana Sur Km 144, San Vicente',
        costo_entrada: 12.00, tiempo_estimado_hrs: 1.5,
        imagen_url: 'https://images.unsplash.com/photo-1533154683836-84ea7a0bc310?auto=format&fit=crop&w=800&q=80',
        distrito: { nombre: 'San Vicente de Cañete' }, categoria: { nombre: 'Cultura e Historia' }
    },
    {
        id_atractivo: 7, id_distrito: 2, id_categoria: 2,
        nombre: 'Santuario Madre del Amor Hermoso',
        descripcion: 'Templo arquitectónico contemporáneo ubicado en lo alto del valle con mirador panorámico hacia los cultivos.',
        horario_atencion: '07:30 AM - 06:00 PM',
        recomendaciones: 'Ingreso libre; respetar el silencio en zonas de oración.',
        direccion: 'Carretera a Imperial Km 2, San Vicente',
        costo_entrada: 0.00, tiempo_estimado_hrs: 1.0,
        imagen_url: 'https://images.unsplash.com/photo-1548625361-58a9b86aa83b?auto=format&fit=crop&w=800&q=80',
        distrito: { nombre: 'San Vicente de Cañete' }, categoria: { nombre: 'Cultura e Historia' }
    },
    {
        id_atractivo: 8, id_distrito: 5, id_categoria: 4,
        nombre: 'Viñedos y Plaza Solar de Pacarán',
        descripcion: 'Ruta tradicional por bodegas familiares productoras de pisco quebranta y paseos por su plaza soleada.',
        horario_atencion: '09:00 AM - 05:30 PM',
        recomendaciones: 'Probar los dulces artesanales y macerados de frutas locales.',
        direccion: 'Plaza Principal de Pacarán s/n',
        costo_entrada: 10.00, tiempo_estimado_hrs: 1.5,
        imagen_url: 'https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?auto=format&fit=crop&w=800&q=80',
        distrito: { nombre: 'Pacarán' }, categoria: { nombre: 'Enoturismo y Gastronomía' }
    },
    {
        id_atractivo: 9, id_distrito: 9, id_categoria: 3,
        nombre: 'Lagunas Medicinales de Las Salinas',
        descripcion: 'Tres lagunas naturales de aguas hipersalinas y barros minerales con propiedades terapéuticas para la piel.',
        horario_atencion: '07:00 AM - 05:00 PM',
        recomendaciones: 'Llevar toalla, sandalias y agua dulce para enjuagarse.',
        direccion: 'Zona Las Salinas, Chilca',
        costo_entrada: 15.00, tiempo_estimado_hrs: 2.0,
        imagen_url: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=800&q=80',
        distrito: { nombre: 'Chilca' }, categoria: { nombre: 'Naturaleza y Paisaje' }
    },
    {
        id_atractivo: 10, id_distrito: 7, id_categoria: 5,
        nombre: 'Playa El Silencio y Boulevard de Asia',
        descripcion: 'Zona costera con servicios turísticos completos, malecón peatonal, gastronomía y deportes náuticos.',
        horario_atencion: '08:00 AM - 10:00 PM',
        recomendaciones: 'Mayor afluencia los fines de semana; estacionamiento disponible.',
        direccion: 'Panamericana Sur Km 97.5, Asia',
        costo_entrada: 0.00, tiempo_estimado_hrs: 2.5,
        imagen_url: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=800&q=80',
        distrito: { nombre: 'Asia' }, categoria: { nombre: 'Playas y Balnearios' }
    }
];

let rutasData = [
    {
        id_ruta: 1, nombre: 'Full Day Aventura & Pisco en Lunahuaná',
        descripcion: 'Arqueología en Incahuasi, descenso de canotaje en el río Cañete y cata en bodega.',
        duracion_horas: 5.0, precio_paquete: 95.00, nivel_dificultad: 'Aventura',
        detalle_ruta: [
            { orden_visita: 1, atractivo: { nombre: 'Complejo Arqueológico Incahuasi' } },
            { orden_visita: 2, atractivo: { nombre: 'Río Cañete - Canotaje y Kayak' } },
            { orden_visita: 3, atractivo: { nombre: 'Bodega Vitivinícola Reina de Lunahuaná' } }
        ]
    },
    {
        id_ruta: 2, nombre: 'Ruta Imperial: Historia y Balneario',
        descripcion: 'Recorrido cultural por el Castillo Unanue, mirador del Santuario y tarde de playa en Cerro Azul.',
        duracion_horas: 5.0, precio_paquete: 45.00, nivel_dificultad: 'Familiar',
        detalle_ruta: [
            { orden_visita: 1, atractivo: { nombre: 'Castillo Unanue' } },
            { orden_visita: 2, atractivo: { nombre: 'Santuario Madre del Amor Hermoso' } },
            { orden_visita: 3, atractivo: { nombre: 'Muelle y Playa de Cerro Azul' } }
        ]
    }
];

let turistasData = [
    { id_turista: 1, nombres: 'Carlos Alberto', apellidos: 'Mendoza Quispe' },
    { id_turista: 2, nombres: 'Valeria Sofía', apellidos: 'Rojas Huamán' },
    { id_turista: 3, nombres: 'Diego Andrés', apellidos: 'Castillo Paredes' },
    { id_turista: 4, nombres: 'Lucía Fernanda', apellidos: 'Torres Salazar' }
];

let visitasData = [
    { id_visita: 1, fecha_visita: '2026-10-15', comentario: 'Excelente experiencia haciendo canotaje, guías muy capacitados.', turista: { nombres: 'Carlos Alberto', apellidos: 'Mendoza Quispe' }, atractivo: { nombre: 'Río Cañete - Canotaje y Kayak' } },
    { id_visita: 2, fecha_visita: '2026-10-20', comentario: 'Hermoso atardecer en el muelle de Cerro Azul y excelente comida marina.', turista: { nombres: 'Diego Andrés', apellidos: 'Castillo Paredes' }, atractivo: { nombre: 'Muelle y Playa de Cerro Azul' } },
    { id_visita: 3, fecha_visita: '2026-11-02', comentario: 'Impresionante arquitectura histórica del Castillo Unanue.', turista: { nombres: 'Lucía Fernanda', apellidos: 'Torres Salazar' }, atractivo: { nombre: 'Castillo Unanue' } }
];

let serviciosData = [
    { nombre: 'Cañete Extremo Expeditions', tipo_servicio: 'Agencia de Aventura', telefono: '987654321', direccion: 'Jr. Grau 210, Plaza de Armas de Lunahuaná', precio_referencial: 65.00, distrito: { nombre: 'Lunahuaná' } },
    { nombre: 'Refugio del Valle Eco-Resort', tipo_servicio: 'Hospedaje', telefono: '987111222', direccion: 'Anexo Catapalla Km 42, Lunahuaná', precio_referencial: 180.00, distrito: { nombre: 'Lunahuaná' } },
    { nombre: 'Restaurante Campestre El Camarón Dorado', tipo_servicio: 'Restaurante', telefono: '987999888', direccion: 'Carretera Lunahuaná Km 37', precio_referencial: 42.00, distrito: { nombre: 'Lunahuaná' } },
    { nombre: 'El Peñón Marino Cevichería', tipo_servicio: 'Restaurante', telefono: '987333444', direccion: 'Malecón José Olaya 145, Cerro Azul', precio_referencial: 38.00, distrito: { nombre: 'Cerro Azul' } },
    { nombre: 'Hotel Plaza San Vicente', tipo_servicio: 'Hospedaje', telefono: '987555666', direccion: 'Jr. Sepúlveda 312, San Vicente de Cañete', precio_referencial: 120.00, distrito: { nombre: 'San Vicente de Cañete' } }
];

const plantillasPrehechas = [
    { nombre: 'Mirador Turístico de San Vicente', id_distrito: 2, id_categoria: 3, costo: 5.00, horas: 1.0, horario: '08:00 AM - 06:00 PM', dir: 'Cerro Candela, San Vicente', rec: 'Llevar cámara fotográfica y gorro.', desc: 'Vista panorámica de 360 grados sobre todo el valle agrícola de Cañete.', img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80' },
    { nombre: 'Bodega Vitivinícola Los Reyes de Zúñiga', id_distrito: 6, id_categoria: 4, costo: 15.00, horas: 1.5, horario: '09:00 AM - 05:30 PM', rec: 'Degustación guiada disponible todo el día.', desc: 'Cata de piscos aromáticos y vinos dulces en antigua bodega colonial.', img: 'https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?auto=format&fit=crop&w=800&q=80' },
    { nombre: 'Playa Bujama Baja', id_distrito: 8, id_categoria: 5, costo: 0.00, horas: 3.0, horario: '07:00 AM - 07:00 PM', rec: 'Ideal para familias y deportes náuticos.', desc: 'Amplia playa de arena fina y aguas tranquilas en el litoral de Mala.', img: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=800&q=80' },
    { nombre: 'Casa Hacienda Montalbán', id_distrito: 2, id_categoria: 2, costo: 10.00, horas: 1.5, horario: '09:00 AM - 04:00 PM', rec: 'Visitas guiadas con reserva previa.', desc: 'Histórica hacienda otorgada a Don Bernardo O’Higgins con arquitectura republicana.', img: 'https://images.unsplash.com/photo-1548625361-58a9b86aa83b?auto=format&fit=crop&w=800&q=80' }
];

// Ejemplo inicial: Cerro Azul (Costa) -> Incahuasi (Lunahuaná) -> Canotaje (Lunahuaná)
let ordenSeleccionRuta = [5, 2, 1];

// ============================================================================
// SISTEMA DE LOGIN SIMPLE (IDENTIFICAR ACCESO ADMIN vs TURISTA)
// ============================================================================
window.abrirModalLogin = function() {
    document.getElementById('loginErrorMsg').classList.add('hidden');
    document.getElementById('modalLogin').classList.remove('hidden');
};

window.cerrarModalLogin = function() {
    document.getElementById('modalLogin').classList.add('hidden');
};

document.getElementById('formLoginAdmin').addEventListener('submit', (e) => {
    e.preventDefault();
    const u = document.getElementById('loginUsuario').value.trim();
    const p = document.getElementById('loginPassword').value.trim();

    if (u === ADMIN_CREDENTIALS.user && p === ADMIN_CREDENTIALS.pass) {
        sessionStorage.setItem('canete_role', 'admin');
        sessionStorage.setItem('canete_admin_user', u);
        cerrarModalLogin();
        aplicarRolInterfaz('admin', u);
    } else {
        document.getElementById('loginErrorMsg').classList.remove('hidden');
    }
});

window.cerrarSesionAdmin = function() {
    sessionStorage.removeItem('canete_role');
    sessionStorage.removeItem('canete_admin_user');
    aplicarRolInterfaz('cliente');
};

function aplicarRolInterfaz(rol, nombreAdmin = 'Admin') {
    rolActual = rol;
    const badge = document.getElementById('sessionBadge');
    const btnLogin = document.getElementById('btnAbrirLogin');
    const btnLogout = document.getElementById('btnCerrarSesion');
    const navCliente = document.getElementById('navCliente');
    const navAdmin = document.getElementById('navAdmin');
    const vistaCliente = document.getElementById('vistaClienteContainer');
    const vistaAdmin = document.getElementById('vistaAdminContainer');
    const subtitle = document.getElementById('roleSubtitle');

    if (rol === 'admin') {
        badge.textContent = `⚙️ Sesión: Administrador (${nombreAdmin})`;
        badge.className = 'session-pill admin-mode';
        btnLogin.classList.add('hidden');
        btnLogout.classList.remove('hidden');

        navCliente.classList.add('hidden');
        navAdmin.classList.remove('hidden');
        vistaCliente.classList.add('hidden');
        vistaAdmin.classList.remove('hidden');
        subtitle.textContent = 'Modo Administración • Gestión de Base de Datos';
        document.getElementById('adminUserLabel').textContent = nombreAdmin;
        activarTab('admin-dashboard');
    } else {
        badge.textContent = '🧳 Sesión: Turista (Visitante)';
        badge.className = 'session-pill user-mode';
        btnLogin.classList.remove('hidden');
        btnLogout.classList.add('hidden');

        navAdmin.classList.add('hidden');
        navCliente.classList.remove('hidden');
        vistaAdmin.classList.add('hidden');
        vistaCliente.classList.remove('hidden');
        subtitle.textContent = 'Portal Oficial del Visitante • Valle & Costa';
        activarTab('explorar');
    }
}

window.activarTab = function(tabId) {
    const contenedorNav = rolActual === 'cliente' ? '#navCliente' : '#navAdmin';
    const contenedorVista = rolActual === 'cliente' ? '#vistaClienteContainer' : '#vistaAdminContainer';

    document.querySelectorAll(`${contenedorNav} .tab-btn`).forEach(b => b.classList.remove('active'));
    document.querySelectorAll(`${contenedorVista} .tab-content`).forEach(c => c.classList.add('hidden'));

    const btn = document.querySelector(`${contenedorNav} .tab-btn[data-tab="${tabId}"]`);
    if (btn) btn.classList.add('active');
    const seccion = document.getElementById(`tab-${tabId}`);
    if (seccion) seccion.classList.remove('hidden');
};

document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => activarTab(btn.dataset.tab));
});

// ============================================================================
// INICIALIZACIÓN
// ============================================================================
document.addEventListener('DOMContentLoaded', async () => {
    document.getElementById('visita_fecha').valueAsDate = new Date();

    const savedRole = sessionStorage.getItem('canete_role');
    const savedUser = sessionStorage.getItem('canete_admin_user') || 'admin';
    if (savedRole === 'admin') {
        aplicarRolInterfaz('admin', savedUser);
    }

    if (!usandoModoDemo && supabaseClient) {
        await sincronizarDesdeSupabase();
    }

    refrescarTodaLaInterfaz();
});

async function sincronizarDesdeSupabase() {
    try {
        const [dRes, cRes, aRes, rRes, tRes, vRes, sRes] = await Promise.all([
            supabaseClient.from('distrito').select('*').order('nombre'),
            supabaseClient.from('categoria').select('*').order('nombre'),
            supabaseClient.from('atractivo').select('*, distrito(nombre), categoria(nombre)').order('id_atractivo', { ascending: false }),
            supabaseClient.from('ruta').select('*, detalle_ruta(orden_visita, atractivo(nombre))').order('id_ruta', { ascending: false }),
            supabaseClient.from('turista').select('*').order('nombres'),
            supabaseClient.from('visita').select('*, turista(nombres, apellidos), atractivo(nombre)').order('fecha_visita', { ascending: false }),
            supabaseClient.from('servicio').select('*, distrito(nombre)').order('nombre')
        ]);

        if (dRes.data?.length) distritosData = dRes.data;
        if (cRes.data?.length) categoriasData = cRes.data;
        if (aRes.data) atractivosData = aRes.data;
        if (rRes.data) rutasData = rRes.data;
        if (tRes.data?.length) turistasData = tRes.data;
        if (vRes.data) visitasData = vRes.data;
        if (sRes.data) serviciosData = sRes.data;
    } catch (err) {
        console.error('Error sincronizando con Supabase:', err);
    }
}

function refrescarTodaLaInterfaz() {
    poblarSelectores();
    filtrarDestinosPrincipal();
    renderizarRutas(rutasData, 'contenedorRutas');
    renderizarRutas(rutasData, 'adminRutasList');
    renderizarArmadorRutas();
    renderizarServicios();
    renderizarVisitas();
    renderizarPanelAdmin();
}

function poblarSelectores() {
    const heroDist = document.getElementById('heroDistrictFilter');
    const crudDist = document.getElementById('id_distrito');
    heroDist.innerHTML = '<option value="">Todos los distritos</option>';
    crudDist.innerHTML = '<option value="">Seleccione distrito...</option>';

    distritosData.forEach(d => {
        heroDist.innerHTML += `<option value="${d.id_distrito}">${d.nombre}</option>`;
        crudDist.innerHTML += `<option value="${d.id_distrito}">${d.nombre}</option>`;
    });

    const crudCat = document.getElementById('id_categoria');
    crudCat.innerHTML = '<option value="">Seleccione categoría...</option>';
    categoriasData.forEach(c => {
        crudCat.innerHTML += `<option value="${c.id_categoria}">${c.nombre}</option>`;
    });

    const visTur = document.getElementById('visita_turista');
    visTur.innerHTML = '<option value="">Seleccione turista...</option>';
    turistasData.forEach(t => {
        visTur.innerHTML += `<option value="${t.id_turista}">${t.nombres} ${t.apellidos}</option>`;
    });

    const visAtr = document.getElementById('visita_atractivo');
    visAtr.innerHTML = '<option value="">Seleccione destino visitado...</option>';
    atractivosData.forEach(a => {
        visAtr.innerHTML += `<option value="${a.id_atractivo}">${a.nombre}</option>`;
    });
}

// ============================================================================
// VISTA CLIENTE: BUSCADOR, TARJETAS Y MODAL DETALLADO
// ============================================================================
const heroInput = document.getElementById('heroSearchInput');
const suggestionsBox = document.getElementById('searchSuggestions');
let categoriaChipActiva = '';

heroInput.addEventListener('input', () => {
    const q = heroInput.value.trim().toLowerCase();
    filtrarDestinosPrincipal();

    if (!q) {
        suggestionsBox.classList.add('hidden');
        return;
    }

    const matches = atractivosData.filter(a =>
        a.nombre.toLowerCase().includes(q) ||
        (a.distrito?.nombre || '').toLowerCase().includes(q) ||
        (a.categoria?.nombre || '').toLowerCase().includes(q)
    ).slice(0, 5);

    if (!matches.length) {
        suggestionsBox.classList.add('hidden');
        return;
    }

    suggestionsBox.innerHTML = matches.map(m => `
        <div class="suggestion-item" onclick="seleccionarSugerencia('${m.nombre.replace(/'/g, "\'")}')">
            <div>
                <strong>${m.nombre}</strong><br>
                <small style="color:#64748b;">📍 ${m.distrito?.nombre} • 🕒 ${m.horario_atencion || '08:00 AM - 05:00 PM'}</small>
            </div>
            <span style="font-weight:700; color:#0f766e;">${Number(m.costo_entrada) === 0 ? 'Gratis' : 'S/ ' + Number(m.costo_entrada).toFixed(2)}</span>
        </div>
    `).join('');
    suggestionsBox.classList.remove('hidden');
});

window.seleccionarSugerencia = function(nombre) {
    heroInput.value = nombre;
    suggestionsBox.classList.add('hidden');
    activarTab('explorar');
    filtrarDestinosPrincipal();
};

document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-box-wrapper')) suggestionsBox.classList.add('hidden');
});

document.getElementById('heroDistrictFilter').addEventListener('change', () => {
    activarTab('explorar');
    filtrarDestinosPrincipal();
});

document.getElementById('btnHeroBuscar').addEventListener('click', () => {
    activarTab('explorar');
    filtrarDestinosPrincipal();
});

document.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
        document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        categoriaChipActiva = chip.dataset.filterCat;
        activarTab('explorar');
        filtrarDestinosPrincipal();
    });
});

function filtrarDestinosPrincipal() {
    const q = heroInput.value.trim().toLowerCase();
    const distId = document.getElementById('heroDistrictFilter').value;

    const filtrados = atractivosData.filter(a => {
        const matchTexto = !q || a.nombre.toLowerCase().includes(q) || (a.descripcion || '').toLowerCase().includes(q);
        const matchDistrito = !distId || String(a.id_distrito) === distId;
        const matchCat = !categoriaChipActiva || (a.categoria?.nombre || '').toLowerCase().includes(categoriaChipActiva.toLowerCase());
        return matchTexto && matchDistrito && matchCat;
    });

    renderizarDestinos(filtrados);
}

function renderizarDestinos(lista) {
    const grid = document.getElementById('gridDestinos');
    document.getElementById('contadorResultados').textContent = `${lista.length} destinos disponibles`;

    if (!lista.length) {
        grid.innerHTML = '<p>No se encontraron lugares turísticos con ese filtro. Intenta con otra búsqueda.</p>';
        return;
    }

    const imgFallback = 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80';

    grid.innerHTML = lista.map(a => {
        const enRuta = ordenSeleccionRuta.includes(a.id_atractivo);
        const costo = Number(a.costo_entrada || 0);
        const precioTxt = costo === 0 ? 'Ingreso Libre' : `S/ ${costo.toFixed(2)}`;

        return `
            <article class="dest-card">
                <div class="dest-img-wrap" onclick="abrirModalDetalle(${a.id_atractivo})">
                    <img src="${a.imagen_url || imgFallback}" alt="${a.nombre}" onerror="this.src='${imgFallback}'">
                    <span class="dest-cat-badge">${a.categoria?.nombre || 'Turismo'}</span>
                    <span class="dest-price-badge">${precioTxt}</span>
                </div>
                <div class="dest-body">
                    <span class="dest-district">📍 ${a.distrito?.nombre || 'Cañete'}</span>
                    <h3>${a.nombre}</h3>
                    <p class="dest-desc">${a.descripcion || ''}</p>
                    <div class="dest-meta">
                        <span>🕒 ${a.horario_atencion || '08:00 AM - 05:00 PM'}</span>
                        <span>⏱️ Estancia: ${a.tiempo_estimado_hrs || 1.5} hrs</span>
                    </div>
                    <div class="card-btn-group">
                        <button class="btn-detail" onclick="abrirModalDetalle(${a.id_atractivo})">Ver ficha</button>
                        <button class="btn-add-route ${enRuta ? 'selected' : ''}" onclick="toggleDestinoEnRuta(${a.id_atractivo})">
                            ${enRuta ? '✓ En Mi Ruta' : '+ A Mi Ruta'}
                        </button>
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

window.abrirModalDetalle = function(id) {
    const a = atractivosData.find(x => x.id_atractivo === id);
    if (!a) return;

    const imgFallback = 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80';
    document.getElementById('modalImg').src = a.imagen_url || imgFallback;
    document.getElementById('modalDistrito').textContent = '📍 ' + (a.distrito?.nombre || 'Cañete');
    document.getElementById('modalCategoria').textContent = a.categoria?.nombre || 'Turismo';
    document.getElementById('modalTitulo').textContent = a.nombre;
    document.getElementById('modalDescripcion').textContent = a.descripcion || 'Destino turístico destacado de Cañete.';
    document.getElementById('modalHorario').textContent = a.horario_atencion || '08:00 AM - 05:00 PM';
    document.getElementById('modalTiempo').textContent = `${a.tiempo_estimado_hrs || 1.5} horas aprox.`;
    document.getElementById('modalCosto').textContent = Number(a.costo_entrada) === 0 ? 'Ingreso Libre' : `S/ ${Number(a.costo_entrada).toFixed(2)}`;
    document.getElementById('modalDireccion').textContent = a.direccion || 'Provincia de Cañete';
    document.getElementById('modalRecomendaciones').textContent = a.recomendaciones || 'Llevar ropa cómoda, bloqueador solar y cámara fotográfica.';

    const btnAgregar = document.getElementById('modalBtnAgregarRuta');
    const yaEsta = ordenSeleccionRuta.includes(a.id_atractivo);
    btnAgregar.textContent = yaEsta ? '✓ Ya está en tu itinerario (Quitar)' : '+ Agregar este destino a Mi Ruta';
    btnAgregar.onclick = () => {
        toggleDestinoEnRuta(a.id_atractivo);
        cerrarModal();
    };

    document.getElementById('modalDetalle').classList.remove('hidden');
};

window.cerrarModal = function() {
    document.getElementById('modalDetalle').classList.add('hidden');
};

function renderizarRutas(lista, contenedorId) {
    const cont = document.getElementById(contenedorId);
    if (!cont) return;
    if (!lista.length) {
        cont.innerHTML = '<p>No hay rutas registradas.</p>';
        return;
    }

    cont.innerHTML = lista.map(r => {
        const pasos = (r.detalle_ruta || []).sort((a, b) => a.orden_visita - b.orden_visita);
        return `
            <div class="route-card">
                <div class="route-top">
                    <span class="route-pill">⏱️ ${r.duracion_horas} hrs totales • ${r.nivel_dificultad || 'Turístico'}</span>
                    <span class="route-price">S/ ${Number(r.precio_paquete || 0).toFixed(2)}</span>
                </div>
                <h3>${r.nombre}</h3>
                <p style="font-size:0.88rem; color:#64748b; margin-top:0.3rem;">${r.descripcion || ''}</p>
                <ol class="route-timeline">
                    ${pasos.map(p => `<li><strong>Parada ${p.orden_visita}:</strong> ${p.atractivo?.nombre || 'Destino'}</li>`).join('')}
                </ol>
            </div>
        `;
    }).join('');
}

// ============================================================================
// ARMADOR DE RUTA CON DISTANCIAS REALISTAS ENTRE DISTRITOS
// ============================================================================
window.toggleDestinoEnRuta = function(id) {
    const idx = ordenSeleccionRuta.indexOf(id);
    if (idx > -1) {
        ordenSeleccionRuta.splice(idx, 1);
    } else {
        ordenSeleccionRuta.push(id);
    }
    filtrarDestinosPrincipal();
    renderizarArmadorRutas();
};

document.getElementById('numViajeros').addEventListener('input', recalcularTotalesRuta);
document.getElementById('modoTraslado').addEventListener('change', recalcularTotalesRuta);

function renderizarArmadorRutas() {
    const cont = document.getElementById('listaSeleccionAtractivos');
    cont.innerHTML = atractivosData.map(a => {
        const pos = ordenSeleccionRuta.indexOf(a.id_atractivo);
        const checked = pos > -1 ? 'checked' : '';
        const badgeOrden = pos > -1 ? `<span class="route-pill" style="margin-left:6px;">Parada #${pos + 1}</span>` : '';

        return `
            <label class="checklist-item">
                <div class="checklist-left">
                    <input type="checkbox" ${checked} onchange="toggleDestinoEnRuta(${a.id_atractivo})">
                    <div>
                        <strong>${a.nombre}</strong>${badgeOrden}<br>
                        <small style="color:#64748b;">📍 ${a.distrito?.nombre} • ⏱️ Estancia: ${a.tiempo_estimado_hrs} hrs</small>
                    </div>
                </div>
                <strong style="color:#0f766e;">S/ ${Number(a.costo_entrada || 0).toFixed(2)}</strong>
            </label>
        `;
    }).join('');

    recalcularTotalesRuta();
}

function recalcularTotalesRuta() {
    const viajeros = Math.max(1, parseInt(document.getElementById('numViajeros').value) || 1);
    const modo = document.getElementById('modoTraslado').value;
    const extraMin = modo === 'holgado' ? 15 : 0;
    document.getElementById('lblViajeros').textContent = viajeros;

    const seleccionados = ordenSeleccionRuta
        .map(id => atractivosData.find(a => a.id_atractivo === id))
        .filter(Boolean);

    let horasVisitas = 0;
    let totalMinutosTraslado = 0;
    let costoPersona = 0;

    seleccionados.forEach((a, idx) => {
        horasVisitas += Number(a.tiempo_estimado_hrs || 1.5);
        costoPersona += Number(a.costo_entrada || 0);

        if (idx < seleccionados.length - 1) {
            const siguiente = seleccionados[idx + 1];
            totalMinutosTraslado += calcularMinutosEntreAtractivos(a, siguiente, extraMin);
        }
    });

    const horasTraslado = totalMinutosTraslado / 60;
    const horasTotales = horasVisitas + horasTraslado;
    const presupuestoTotal = costoPersona * viajeros;

    document.getElementById('horasSoloVisitas').textContent = `${horasVisitas.toFixed(1)} hrs`;
    document.getElementById('horasEntretiempo').textContent = formatearMinutos(totalMinutosTraslado);
    document.getElementById('totalHorasRuta').textContent = `${horasTotales.toFixed(1)} hrs`;
    document.getElementById('totalPrecioRuta').textContent = `S/ ${presupuestoTotal.toFixed(2)}`;

    const timeline = document.getElementById('detalleParadasSeleccionadas');
    if (!seleccionados.length) {
        timeline.innerHTML = '<p style="color:#64748b; font-size:0.88rem;">Selecciona al menos un atractivo a la izquierda para calcular los tiempos de visita y traslado realistas.</p>';
        return;
    }

    let htmlTimeline = '';
    seleccionados.forEach((s, index) => {
        htmlTimeline += `
            <div class="timeline-step">
                <strong>${index + 1}. ${s.nombre}</strong> (${s.distrito?.nombre})<br>
                <span style="color:#64748b;">⏱️ Estancia: ${s.tiempo_estimado_hrs} hrs • 💵 Entradas: S/ ${(Number(s.costo_entrada) * viajeros).toFixed(2)}</span>
            </div>
        `;
        if (index < seleccionados.length - 1) {
            const sig = seleccionados[index + 1];
            const minsTramo = calcularMinutosEntreAtractivos(s, sig, extraMin);
            const mismoDistrito = s.id_distrito === sig.id_distrito;
            const etiquetaTramo = mismoDistrito
                ? `Traslado interno en ${s.distrito?.nombre}`
                : `Viaje en ruta: ${s.distrito?.nombre} → ${sig.distrito?.nombre}`;

            htmlTimeline += `
                <div class="timeline-buffer">
                    🚗 ${etiquetaTramo}: <strong>+${formatearMinutos(minsTramo)}</strong>
                </div>
            `;
        }
    });
    timeline.innerHTML = htmlTimeline;
}

document.getElementById('formGuardarRutaPersonalizada').addEventListener('submit', async (e) => {
    e.preventDefault();
    const seleccionados = ordenSeleccionRuta
        .map(id => atractivosData.find(a => a.id_atractivo === id))
        .filter(Boolean);

    if (!seleccionados.length) return alert('Selecciona al menos 1 destino para guardar tu ruta.');

    const nombre = document.getElementById('nuevaRutaNombre').value.trim();
    const descripcion = document.getElementById('nuevaRutaDesc').value.trim() || 'Ruta personalizada armada por el visitante.';
    const extraMin = document.getElementById('modoTraslado').value === 'holgado' ? 15 : 0;

    let horasVisitas = 0;
    let minsTraslado = 0;
    seleccionados.forEach((a, idx) => {
        horasVisitas += Number(a.tiempo_estimado_hrs || 1.5);
        if (idx < seleccionados.length - 1) {
            minsTraslado += calcularMinutosEntreAtractivos(a, seleccionados[idx + 1], extraMin);
        }
    });

    const duracion_horas = Number((horasVisitas + (minsTraslado / 60)).toFixed(1));
    const precio_paquete = seleccionados.reduce((acc, a) => acc + Number(a.costo_entrada || 0), 0);

    if (!usandoModoDemo && supabaseClient) {
        const { data: rutaCreada, error } = await supabaseClient
            .from('ruta')
            .insert([{ nombre, descripcion, duracion_horas, precio_paquete, nivel_dificultad: 'Personalizado' }])
            .select()
            .single();

        if (error) return alert('Error al guardar ruta en Supabase: ' + error.message);

        const detalles = seleccionados.map((atr, idx) => ({
            id_ruta: rutaCreada.id_ruta,
            id_atractivo: atr.id_atractivo,
            orden_visita: idx + 1
        }));

        const { error: errDet } = await supabaseClient.from('detalle_ruta').insert(detalles);
        if (errDet) return alert('Error al guardar paradas: ' + errDet.message);

        await sincronizarDesdeSupabase();
    } else {
        rutasData.unshift({
            id_ruta: Date.now(),
            nombre,
            descripcion,
            duracion_horas,
            precio_paquete,
            nivel_dificultad: 'Personalizado',
            detalle_ruta: seleccionados.map((s, i) => ({ orden_visita: i + 1, atractivo: { nombre: s.nombre } }))
        });
    }

    document.getElementById('formGuardarRutaPersonalizada').reset();
    refrescarTodaLaInterfaz();
    alert(`¡Ruta "${nombre}" guardada con éxito (${duracion_horas} hrs totales con traslados)!`);
    activarTab('explorar');
});

// ============================================================================
// VISTA CLIENTE: SERVICIOS Y REGISTRO DE VISITAS
// ============================================================================
function renderizarServicios(filtro = '') {
    const grid = document.getElementById('gridServicios');
    const lista = filtro ? serviciosData.filter(s => s.tipo_servicio === filtro) : serviciosData;
    grid.innerHTML = lista.map(s => `
        <div class="service-card">
            <span class="route-pill">${s.tipo_servicio}</span>
            <h3 style="margin:0.5rem 0 0.25rem 0; font-size:1.05rem;">${s.nombre}</h3>
            <p style="font-size:0.85rem; color:#64748b;">📍 ${s.distrito?.nombre} — ${s.direccion}</p>
            <div style="margin-top:0.75rem; display:flex; justify-content:space-between; font-weight:700; font-size:0.88rem;">
                <span>📞 ${s.telefono || 'Sin teléfono'}</span>
                <span style="color:#0f766e;">Desde S/ ${Number(s.precio_referencial || 0).toFixed(2)}</span>
            </div>
        </div>
    `).join('');
}

document.getElementById('filtroTipoServicio').addEventListener('change', (e) => renderizarServicios(e.target.value));

function renderizarVisitas() {
    const cont = document.getElementById('listaVisitasCards');
    cont.innerHTML = visitasData.map(v => `
        <div class="review-card">
            <div style="display:flex; justify-content:space-between; font-size:0.8rem; color:#64748b; margin-bottom:0.4rem;">
                <strong>👤 ${v.turista?.nombres} ${v.turista?.apellidos}</strong>
                <span>📅 ${v.fecha_visita}</span>
            </div>
            <div style="font-weight:700; color:#0f766e; margin-bottom:0.3rem;">📍 ${v.atractivo?.nombre}</div>
            <p style="font-size:0.88rem;">"${v.comentario || 'Visita registrada sin comentario.'}"</p>
        </div>
    `).join('');
}

document.getElementById('formVisita').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id_turista = parseInt(document.getElementById('visita_turista').value);
    const id_atractivo = parseInt(document.getElementById('visita_atractivo').value);
    const fecha_visita = document.getElementById('visita_fecha').value;
    const comentario = document.getElementById('visita_comentario').value.trim();

    if (!usandoModoDemo && supabaseClient) {
        const { error } = await supabaseClient.from('visita').insert([{ id_turista, id_atractivo, fecha_visita, comentario }]);
        if (error) return alert('Error al registrar visita: ' + error.message);
        await sincronizarDesdeSupabase();
    } else {
        const t = turistasData.find(x => x.id_turista === id_turista);
        const a = atractivosData.find(x => x.id_atractivo === id_atractivo);
        visitasData.unshift({ id_visita: Date.now(), fecha_visita, comentario, turista: t, atractivo: a });
    }

    document.getElementById('visita_comentario').value = '';
    refrescarTodaLaInterfaz();
    alert('¡Gracias! Tu visita y comentario se han registrado.');
});

// ============================================================================
// PANEL ADMINISTRADOR: DASHBOARD, RESUMEN Y CRUD COMPLETO
// ============================================================================
function renderizarPanelAdmin() {
    document.getElementById('kpiAtractivos').textContent = atractivosData.length;
    document.getElementById('kpiRutas').textContent = rutasData.length;
    document.getElementById('kpiVisitas').textContent = visitasData.length;
    document.getElementById('kpiServicios').textContent = serviciosData.length;

    const sumaEntradas = atractivosData.reduce((acc, a) => acc + Number(a.costo_entrada || 0), 0);
    const promedio = atractivosData.length ? (sumaEntradas / atractivosData.length) : 0;
    document.getElementById('kpiPromedioEntrada').textContent = `S/ ${promedio.toFixed(2)}`;

    const tbodyResumen = document.getElementById('tablaResumenAdmin');
    tbodyResumen.innerHTML = atractivosData.map(a => {
        const countVisitas = visitasData.filter(v => v.atractivo?.nombre === a.nombre || v.id_atractivo === a.id_atractivo).length;
        return `
            <tr>
                <td>#${a.id_atractivo}</td>
                <td><strong>${a.nombre}</strong></td>
                <td>${a.distrito?.nombre || '-'}</td>
                <td>${a.categoria?.nombre || '-'}</td>
                <td>${a.horario_atencion || '08:00 AM - 05:00 PM'}</td>
                <td>S/ ${Number(a.costo_entrada || 0).toFixed(2)}</td>
                <td><span class="route-pill">${countVisitas} visitas</span></td>
            </tr>
        `;
    }).join('');

    renderizarTablaCrud(atractivosData);

    const tbodyVisitas = document.getElementById('tablaVisitasAdmin');
    tbodyVisitas.innerHTML = visitasData.map(v => `
        <tr>
            <td>${v.fecha_visita}</td>
            <td>${v.turista?.nombres} ${v.turista?.apellidos}</td>
            <td><strong>${v.atractivo?.nombre}</strong></td>
            <td>${v.comentario || '-'}</td>
            <td><button class="btn-sm btn-delete" onclick="eliminarVisita(${v.id_visita})">Eliminar</button></td>
        </tr>
    `).join('');
}

function renderizarTablaCrud(lista) {
    const tbody = document.getElementById('tablaAtractivos');
    tbody.innerHTML = lista.map(a => `
        <tr>
            <td>#${a.id_atractivo}</td>
            <td><strong>${a.nombre}</strong></td>
            <td>${a.distrito?.nombre || '-'}</td>
            <td>${a.categoria?.nombre || '-'}</td>
            <td>S/ ${Number(a.costo_entrada || 0).toFixed(2)} • ${a.tiempo_estimado_hrs}h</td>
            <td>
                <button class="btn-sm btn-edit" onclick="editarAtractivo(${a.id_atractivo})">Editar</button>
                <button class="btn-sm btn-delete" onclick="eliminarAtractivo(${a.id_atractivo})">Eliminar</button>
            </td>
        </tr>
    `).join('');
}

document.getElementById('buscarTablaCrud').addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase();
    const filtrados = atractivosData.filter(a =>
        a.nombre.toLowerCase().includes(q) || (a.distrito?.nombre || '').toLowerCase().includes(q)
    );
    renderizarTablaCrud(filtrados);
});

document.getElementById('plantillaRapida').addEventListener('change', (e) => {
    const idx = e.target.value;
    if (idx === '') return;
    const p = plantillasPrehechas[parseInt(idx)];
    document.getElementById('nombre').value = p.nombre;
    document.getElementById('id_distrito').value = p.id_distrito;
    document.getElementById('id_categoria').value = p.id_categoria;
    document.getElementById('costo_entrada').value = p.costo;
    document.getElementById('tiempo_estimado_hrs').value = p.horas;
    document.getElementById('horario_atencion').value = p.horario;
    document.getElementById('direccion').value = p.dir;
    document.getElementById('recomendaciones').value = p.rec;
    document.getElementById('descripcion').value = p.desc;
    document.getElementById('imagen_url').value = p.img;
});

document.getElementById('formAtractivo').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('id_atractivo').value;
    const id_distrito = parseInt(document.getElementById('id_distrito').value);
    const id_categoria = parseInt(document.getElementById('id_categoria').value);

    const payload = {
        nombre: document.getElementById('nombre').value.trim(),
        id_distrito,
        id_categoria,
        costo_entrada: parseFloat(document.getElementById('costo_entrada').value) || 0,
        tiempo_estimado_hrs: parseFloat(document.getElementById('tiempo_estimado_hrs').value) || 1.5,
        horario_atencion: document.getElementById('horario_atencion').value.trim() || '08:30 AM - 05:00 PM',
        direccion: document.getElementById('direccion').value.trim(),
        recomendaciones: document.getElementById('recomendaciones').value.trim(),
        imagen_url: document.getElementById('imagen_url').value.trim() || null,
        descripcion: document.getElementById('descripcion').value.trim()
    };

    if (!usandoModoDemo && supabaseClient) {
        const res = id
            ? await supabaseClient.from('atractivo').update(payload).eq('id_atractivo', id)
            : await supabaseClient.from('atractivo').insert([payload]);
        if (res.error) return alert('Error en Supabase: ' + res.error.message);
        await sincronizarDesdeSupabase();
    } else {
        const distObj = distritosData.find(d => d.id_distrito === id_distrito);
        const catObj = categoriasData.find(c => c.id_categoria === id_categoria);
        if (id) {
            const idx = atractivosData.findIndex(a => a.id_atractivo === parseInt(id));
            atractivosData[idx] = { ...atractivosData[idx], ...payload, distrito: distObj, categoria: catObj };
        } else {
            atractivosData.unshift({ id_atractivo: Date.now(), ...payload, distrito: distObj, categoria: catObj });
        }
    }

    resetearFormularioCrud();
    refrescarTodaLaInterfaz();
    alert(id ? '¡Atractivo actualizado correctamente!' : '¡Nuevo atractivo registrado!');
});

window.editarAtractivo = function(id) {
    const a = atractivosData.find(x => x.id_atractivo === id);
    if (!a) return;
    document.getElementById('id_atractivo').value = a.id_atractivo;
    document.getElementById('nombre').value = a.nombre;
    document.getElementById('id_distrito').value = a.id_distrito;
    document.getElementById('id_categoria').value = a.id_categoria;
    document.getElementById('costo_entrada').value = a.costo_entrada || 0;
    document.getElementById('tiempo_estimado_hrs').value = a.tiempo_estimado_hrs || 1.5;
    document.getElementById('horario_atencion').value = a.horario_atencion || '';
    document.getElementById('direccion').value = a.direccion || '';
    document.getElementById('recomendaciones').value = a.recomendaciones || '';
    document.getElementById('imagen_url').value = a.imagen_url || '';
    document.getElementById('descripcion').value = a.descripcion || '';

    document.getElementById('formTitle').textContent = 'Editando Atractivo #' + a.id_atractivo;
    document.getElementById('btnGuardar').textContent = 'Actualizar Cambios';
    document.getElementById('btnCancelar').classList.remove('hidden');
};

document.getElementById('btnCancelar').addEventListener('click', resetearFormularioCrud);

function resetearFormularioCrud() {
    document.getElementById('formAtractivo').reset();
    document.getElementById('id_atractivo').value = '';
    document.getElementById('formTitle').textContent = 'Registrar Nuevo Atractivo';
    document.getElementById('btnGuardar').textContent = 'Guardar Registro';
    document.getElementById('btnCancelar').classList.add('hidden');
}

window.eliminarAtractivo = async function(id) {
    if (!confirm('¿Estás seguro de eliminar este atractivo de la base de datos?')) return;
    if (!usandoModoDemo && supabaseClient) {
        const { error } = await supabaseClient.from('atractivo').delete().eq('id_atractivo', id);
        if (error) return alert('No se puede eliminar (tiene rutas o visitas asociadas): ' + error.message);
        await sincronizarDesdeSupabase();
    } else {
        atractivosData = atractivosData.filter(a => a.id_atractivo !== id);
    }
    ordenSeleccionRuta = ordenSeleccionRuta.filter(x => x !== id);
    refrescarTodaLaInterfaz();
};

window.eliminarVisita = async function(id) {
    if (!confirm('¿Eliminar este registro de visita?')) return;
    if (!usandoModoDemo && supabaseClient) {
        const { error } = await supabaseClient.from('visita').delete().eq('id_visita', id);
        if (error) return alert('Error al eliminar visita: ' + error.message);
        await sincronizarDesdeSupabase();
    } else {
        visitasData = visitasData.filter(v => v.id_visita !== id);
    }
    refrescarTodaLaInterfaz();
};
