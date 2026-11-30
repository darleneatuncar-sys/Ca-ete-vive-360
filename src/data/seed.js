// ============================================================================
// DATOS PRECARGADOS COMPLETOS (respaldo / modo demo)
// ============================================================================

export const distritosSeed = [
  { id_distrito: 1, nombre: 'Lunahuaná' },
  { id_distrito: 2, nombre: 'San Vicente de Cañete' },
  { id_distrito: 3, nombre: 'Cerro Azul' },
  { id_distrito: 4, nombre: 'Imperial' },
  { id_distrito: 5, nombre: 'Pacarán' },
  { id_distrito: 6, nombre: 'Zúñiga' },
  { id_distrito: 7, nombre: 'Asia' },
  { id_distrito: 8, nombre: 'Mala' },
  { id_distrito: 9, nombre: 'Chilca' },
]

export const categoriasSeed = [
  { id_categoria: 1, nombre: 'Aventura y Deportes' },
  { id_categoria: 2, nombre: 'Cultura e Historia' },
  { id_categoria: 3, nombre: 'Naturaleza y Paisaje' },
  { id_categoria: 4, nombre: 'Enoturismo y Gastronomía' },
  { id_categoria: 5, nombre: 'Playas y Balnearios' },
]

export const atractivosSeed = [
  {
    id_atractivo: 1,
    id_distrito: 1,
    id_categoria: 1,
    nombre: 'Río Cañete - Canotaje y Kayak',
    descripcion:
      'Descenso lleno de adrenalina por rápidos de nivel II a IV rodeados de bosques ribereños y frutales del valle.',
    horario_atencion: '08:30 AM - 04:30 PM',
    recomendaciones:
      'Llevar ropa de cambio, calzado sujeto al pie y bloqueador solar.',
    direccion: 'Carretera Cañete - Yauyos Km 38, Lunahuaná',
    costo_entrada: 45.0,
    tiempo_estimado_hrs: 2.0,
    imagen_url:
      'https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&w=800&q=80',
    distrito: { nombre: 'Lunahuaná' },
    categoria: { nombre: 'Aventura y Deportes' },
  },
  {
    id_atractivo: 2,
    id_distrito: 1,
    id_categoria: 2,
    nombre: 'Complejo Arqueológico Incahuasi',
    descripcion:
      'Imponente centro administrativo, religioso y militar inca construido en piedra y barro en el siglo XV.',
    horario_atencion: '08:00 AM - 05:00 PM',
    recomendaciones: 'Usar gorro, zapatillas de caminata y llevar agua hidratante.',
    direccion: 'Anexo Paullo, Km 29.5, Lunahuaná',
    costo_entrada: 10.0,
    tiempo_estimado_hrs: 1.5,
    imagen_url:
      'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=800&q=80',
    distrito: { nombre: 'Lunahuaná' },
    categoria: { nombre: 'Cultura e Historia' },
  },
  {
    id_atractivo: 3,
    id_distrito: 1,
    id_categoria: 4,
    nombre: 'Bodega Vitivinícola Reina de Lunahuaná',
    descripcion:
      'Recorrido guiado por antiguos lagares coloniales con cata gratuita de piscos puros, acholados y vinos.',
    horario_atencion: '09:00 AM - 06:00 PM',
    recomendaciones:
      'Ideal para visitar después del almuerzo; degustación incluida.',
    direccion: 'Anexo Catapalla Km 41, Lunahuaná',
    costo_entrada: 15.0,
    tiempo_estimado_hrs: 1.0,
    imagen_url:
      'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=800&q=80',
    distrito: { nombre: 'Lunahuaná' },
    categoria: { nombre: 'Enoturismo y Gastronomía' },
  },
  {
    id_atractivo: 4,
    id_distrito: 1,
    id_categoria: 1,
    nombre: 'Puente Colgante de Catapalla y Canopy',
    descripcion:
      'Cruce peatonal histórico sobre el río Cañete acompañado de un circuito de tirolesa aérea de 450 metros.',
    horario_atencion: '09:00 AM - 05:00 PM',
    recomendaciones: 'Apto para familias; peso máximo en canopy 100 kg.',
    direccion: 'Anexo Catapalla, Lunahuaná',
    costo_entrada: 35.0,
    tiempo_estimado_hrs: 1.5,
    imagen_url:
      'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?auto=format&fit=crop&w=800&q=80',
    distrito: { nombre: 'Lunahuaná' },
    categoria: { nombre: 'Aventura y Deportes' },
  },
  {
    id_atractivo: 5,
    id_distrito: 3,
    id_categoria: 5,
    nombre: 'Muelle y Playa de Cerro Azul',
    descripcion:
      'Muelle centenario de madera con vista privilegiada al océano Pacífico, ideal para surf, pesca y atardeceres.',
    horario_atencion: '06:00 AM - 08:00 PM',
    recomendaciones:
      'Visitar entre las 4:30 PM y 6:00 PM para disfrutar la puesta de sol.',
    direccion: 'Malecón José Olaya s/n, Cerro Azul',
    costo_entrada: 5.0,
    tiempo_estimado_hrs: 2.0,
    imagen_url:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    distrito: { nombre: 'Cerro Azul' },
    categoria: { nombre: 'Playas y Balnearios' },
  },
  {
    id_atractivo: 6,
    id_distrito: 2,
    id_categoria: 2,
    nombre: 'Castillo Unanue',
    descripcion:
      'Majestuosa casona histórica del siglo XIX de estilo neogótico europeo con jardines y túneles subterráneos.',
    horario_atencion: '09:00 AM - 04:30 PM',
    recomendaciones:
      'Consultar disponibilidad de guía local en la puerta principal.',
    direccion: 'Panamericana Sur Km 144, San Vicente',
    costo_entrada: 12.0,
    tiempo_estimado_hrs: 1.5,
    imagen_url:
      'https://images.unsplash.com/photo-1533154683836-84ea7a0bc310?auto=format&fit=crop&w=800&q=80',
    distrito: { nombre: 'San Vicente de Cañete' },
    categoria: { nombre: 'Cultura e Historia' },
  },
  {
    id_atractivo: 7,
    id_distrito: 2,
    id_categoria: 2,
    nombre: 'Santuario Madre del Amor Hermoso',
    descripcion:
      'Templo arquitectónico contemporáneo ubicado en lo alto del valle con mirador panorámico hacia los cultivos.',
    horario_atencion: '07:30 AM - 06:00 PM',
    recomendaciones:
      'Ingreso libre; respetar el silencio en zonas de oración.',
    direccion: 'Carretera a Imperial Km 2, San Vicente',
    costo_entrada: 0.0,
    tiempo_estimado_hrs: 1.0,
    imagen_url:
      'https://images.unsplash.com/photo-1548625361-58a9b86aa83b?auto=format&fit=crop&w=800&q=80',
    distrito: { nombre: 'San Vicente de Cañete' },
    categoria: { nombre: 'Cultura e Historia' },
  },
  {
    id_atractivo: 8,
    id_distrito: 5,
    id_categoria: 4,
    nombre: 'Viñedos y Plaza Solar de Pacarán',
    descripcion:
      'Ruta tradicional por bodegas familiares productoras de pisco quebranta y paseos por su plaza soleada.',
    horario_atencion: '09:00 AM - 05:30 PM',
    recomendaciones:
      'Probar los dulces artesanales y macerados de frutas locales.',
    direccion: 'Plaza Principal de Pacarán s/n',
    costo_entrada: 10.0,
    tiempo_estimado_hrs: 1.5,
    imagen_url:
      'https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?auto=format&fit=crop&w=800&q=80',
    distrito: { nombre: 'Pacarán' },
    categoria: { nombre: 'Enoturismo y Gastronomía' },
  },
  {
    id_atractivo: 9,
    id_distrito: 9,
    id_categoria: 3,
    nombre: 'Lagunas Medicinales de Las Salinas',
    descripcion:
      'Tres lagunas naturales de aguas hipersalinas y barros minerales con propiedades terapéuticas para la piel.',
    horario_atencion: '07:00 AM - 05:00 PM',
    recomendaciones: 'Llevar toalla, sandalias y agua dulce para enjuagarse.',
    direccion: 'Zona Las Salinas, Chilca',
    costo_entrada: 15.0,
    tiempo_estimado_hrs: 2.0,
    imagen_url:
      'https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=800&q=80',
    distrito: { nombre: 'Chilca' },
    categoria: { nombre: 'Naturaleza y Paisaje' },
  },
  {
    id_atractivo: 10,
    id_distrito: 7,
    id_categoria: 5,
    nombre: 'Playa El Silencio y Boulevard de Asia',
    descripcion:
      'Zona costera con servicios turísticos completos, malecón peatonal, gastronomía y deportes náuticos.',
    horario_atencion: '08:00 AM - 10:00 PM',
    recomendaciones:
      'Mayor afluencia los fines de semana; estacionamiento disponible.',
    direccion: 'Panamericana Sur Km 97.5, Asia',
    costo_entrada: 0.0,
    tiempo_estimado_hrs: 2.5,
    imagen_url:
      'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=800&q=80',
    distrito: { nombre: 'Asia' },
    categoria: { nombre: 'Playas y Balnearios' },
  },
]

export const rutasSeed = [
  {
    id_ruta: 1,
    nombre: 'Full Day Aventura & Pisco en Lunahuaná',
    descripcion:
      'Arqueología en Incahuasi, descenso de canotaje en el río Cañete y cata en bodega.',
    duracion_horas: 5.0,
    precio_paquete: 95.0,
    nivel_dificultad: 'Aventura',
    detalle_ruta: [
      { orden_visita: 1, atractivo: { nombre: 'Complejo Arqueológico Incahuasi' } },
      { orden_visita: 2, atractivo: { nombre: 'Río Cañete - Canotaje y Kayak' } },
      {
        orden_visita: 3,
        atractivo: { nombre: 'Bodega Vitivinícola Reina de Lunahuaná' },
      },
    ],
  },
  {
    id_ruta: 2,
    nombre: 'Ruta Imperial: Historia y Balneario',
    descripcion:
      'Recorrido cultural por el Castillo Unanue, mirador del Santuario y tarde de playa en Cerro Azul.',
    duracion_horas: 5.0,
    precio_paquete: 45.0,
    nivel_dificultad: 'Familiar',
    detalle_ruta: [
      { orden_visita: 1, atractivo: { nombre: 'Castillo Unanue' } },
      { orden_visita: 2, atractivo: { nombre: 'Santuario Madre del Amor Hermoso' } },
      { orden_visita: 3, atractivo: { nombre: 'Muelle y Playa de Cerro Azul' } },
    ],
  },
]

export const turistasSeed = [
  { id_turista: 1, nombres: 'Carlos Alberto', apellidos: 'Mendoza Quispe' },
  { id_turista: 2, nombres: 'Valeria Sofía', apellidos: 'Rojas Huamán' },
  { id_turista: 3, nombres: 'Diego Andrés', apellidos: 'Castillo Paredes' },
  { id_turista: 4, nombres: 'Lucía Fernanda', apellidos: 'Torres Salazar' },
]

export const visitasSeed = [
  {
    id_visita: 1,
    fecha_visita: '2026-10-15',
    comentario:
      'Excelente experiencia haciendo canotaje, guías muy capacitados.',
    turista: { nombres: 'Carlos Alberto', apellidos: 'Mendoza Quispe' },
    atractivo: { nombre: 'Río Cañete - Canotaje y Kayak' },
  },
  {
    id_visita: 2,
    fecha_visita: '2026-10-20',
    comentario:
      'Hermoso atardecer en el muelle de Cerro Azul y excelente comida marina.',
    turista: { nombres: 'Diego Andrés', apellidos: 'Castillo Paredes' },
    atractivo: { nombre: 'Muelle y Playa de Cerro Azul' },
  },
  {
    id_visita: 3,
    fecha_visita: '2026-11-02',
    comentario: 'Impresionante arquitectura histórica del Castillo Unanue.',
    turista: { nombres: 'Lucía Fernanda', apellidos: 'Torres Salazar' },
    atractivo: { nombre: 'Castillo Unanue' },
  },
]

export const serviciosSeed = [
  {
    id_servicio: 1,
    id_distrito: 1,
    nombre: 'Cañete Extremo Expeditions',
    tipo_servicio: 'Agencia de Aventura',
    telefono: '987654321',
    direccion: 'Jr. Grau 210, Plaza de Armas de Lunahuaná',
    precio_referencial: 65.0,
    distrito: { nombre: 'Lunahuaná' },
  },
  {
    id_servicio: 2,
    id_distrito: 1,
    nombre: 'Refugio del Valle Eco-Resort',
    tipo_servicio: 'Hospedaje',
    telefono: '987111222',
    direccion: 'Anexo Catapalla Km 42, Lunahuaná',
    precio_referencial: 180.0,
    distrito: { nombre: 'Lunahuaná' },
  },
  {
    id_servicio: 3,
    id_distrito: 1,
    nombre: 'Restaurante Campestre El Camarón Dorado',
    tipo_servicio: 'Restaurante',
    telefono: '987999888',
    direccion: 'Carretera Lunahuaná Km 37',
    precio_referencial: 42.0,
    distrito: { nombre: 'Lunahuaná' },
  },
  {
    id_servicio: 4,
    id_distrito: 3,
    nombre: 'El Peñón Marino Cevichería',
    tipo_servicio: 'Restaurante',
    telefono: '987333444',
    direccion: 'Malecón José Olaya 145, Cerro Azul',
    precio_referencial: 38.0,
    distrito: { nombre: 'Cerro Azul' },
  },
  {
    id_servicio: 5,
    id_distrito: 2,
    nombre: 'Hotel Plaza San Vicente',
    tipo_servicio: 'Hospedaje',
    telefono: '987555666',
    direccion: 'Jr. Sepúlveda 312, San Vicente de Cañete',
    precio_referencial: 120.0,
    distrito: { nombre: 'San Vicente de Cañete' },
  },
]

export const plantillasPrehechas = [
  {
    id_servicio: 6,
    id_distrito: 8,
    nombre: 'Mirador Turístico de San Vicente',
    id_distrito: 2,
    id_categoria: 3,
    costo: 5.0,
    horas: 1.0,
    horario: '08:00 AM - 06:00 PM',
    dir: 'Cerro Candela, San Vicente',
    rec: 'Llevar cámara fotográfica y gorro.',
    desc: 'Vista panorámica de 360 grados sobre todo el valle agrícola de Cañete.',
    img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
  },
  {
    nombre: 'Bodega Vitivinícola Los Reyes de Zúñiga',
    id_distrito: 6,
    id_categoria: 4,
    costo: 15.0,
    horas: 1.5,
    horario: '09:00 AM - 05:30 PM',
    rec: 'Degustación guiada disponible todo el día.',
    desc: 'Cata de piscos aromáticos y vinos dulces en antigua bodega colonial.',
    img: 'https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?auto=format&fit=crop&w=800&q=80',
  },
  {
    nombre: 'Playa Bujama Baja',
    id_distrito: 8,
    id_categoria: 5,
    costo: 0.0,
    horas: 3.0,
    horario: '07:00 AM - 07:00 PM',
    rec: 'Ideal para familias y deportes náuticos.',
    desc: 'Amplia playa de arena fina y aguas tranquilas en el litoral de Mala.',
    img: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=800&q=80',
  },
  {
    nombre: 'Casa Hacienda Montalbán',
    id_distrito: 2,
    id_categoria: 2,
    costo: 10.0,
    horas: 1.5,
    horario: '09:00 AM - 04:00 PM',
    rec: 'Visitas guiadas con reserva previa.',
    desc: 'Histórica hacienda otorgada a Don Bernardo O’Higgins con arquitectura republicana.',
    img: 'https://images.unsplash.com/photo-1548625361-58a9b86aa83b?auto=format&fit=crop&w=800&q=80',
  },
]

// Ejemplo inicial: Cerro Azul (Costa) -> Incahuasi (Lunahuaná) -> Canotaje (Lunahuaná)
export const ordenSeleccionRutaInicial = [5, 2, 1]
