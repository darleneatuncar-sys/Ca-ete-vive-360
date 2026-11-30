# Cañete Vive 360°

Plataforma turística académica para explorar atractivos de Cañete, armar itinerarios, registrar reseñas y administrar información turística mediante React, Vite, Tailwind CSS y Supabase PostgreSQL.

## Tecnologías

- React 18 + Vite
- Tailwind CSS
- Supabase PostgreSQL mediante `@supabase/supabase-js`
- Poppins alojada localmente

## Ejecutar el proyecto

```bash
npm install
npm run dev
```

Para generar una versión de producción:

```bash
npm run build
```

## Estructura del proyecto

```text
Canete-Vive/
├── src/
│   ├── assets/                 # Logo, imagen del hero y fuentes
│   ├── components/
│   │   ├── admin/              # Panel y CRUD administrativos
│   │   ├── cliente/            # Pantallas para turistas
│   │   └── *.jsx               # Componentes compartidos: hero, navegación y modales
│   ├── data/seed.js            # Datos de respaldo para modo demostración
│   ├── lib/supabase.js         # Cliente y configuración de Supabase
│   ├── utils/                  # Cálculos de tiempos y constantes
│   ├── App.jsx                 # Estado, flujos y operaciones CRUD
│   └── main.jsx                # Punto de entrada de React
├── public/images/destinos/     # Fotos del carrusel de destinos
├── canete_vive_360.sql         # Esquema completo y datos iniciales (solo base nueva)
├── add_servicio_imagen_url.sql # Cambio opcional para foto de servicios
├── INFORME_Y_DICCIONARIO.md    # Informe académico y diccionario de datos
└── package.json
```

## Cómo funciona la web

### Vista turista

1. **Inicio:** muestra el hero, destinos destacados y reseñas.
2. **Explorar:** consulta los atractivos disponibles y las rutas prearmadas.
3. **Armar mi ruta:** el usuario selecciona atractivos, define el orden y obtiene tiempos de traslado, duración y costo estimado.
4. **Estadía y tours:** muestra los servicios turísticos registrados.
5. **Reseña:** el turista crea o identifica su perfil por correo y publica una visita/reseña.

El inicio de sesión del turista es una identificación de demostración por correo: no es un sistema de contraseña ni Supabase Auth.

### Vista administrador

El acceso administrativo está en la ruta `/admin`. Es un control local para fines académicos, no un mecanismo seguro para producción.

El administrador puede:

- Consultar el dashboard.
- Gestionar atractivos turísticos.
- Consultar rutas y sus paradas.
- Revisar o eliminar visitas.
- Gestionar distritos y categorías.
- Gestionar servicios turísticos.

Las eliminaciones usan una confirmación visual y las operaciones muestran avisos de éxito o error dentro de la página.

## Supabase

La conexión se configura en `src/lib/supabase.js`. La aplicación sincroniza las tablas al iniciar y usa Supabase para los CRUD cuando hay credenciales configuradas. Si no existen, funciona con los datos de `src/data/seed.js`.

> `canete_vive_360.sql` contiene instrucciones `DROP TABLE`. Úsalo únicamente para crear una base de datos nueva; no lo ejecutes sobre una base que ya contiene información.

### Foto de servicios

La tabla original `servicio` no incluía foto. Si se desea guardar la imagen subida desde el CRUD de servicios, ejecutar una sola vez:

```sql
ALTER TABLE servicio
ADD COLUMN IF NOT EXISTS imagen_url TEXT;
```

El archivo `add_servicio_imagen_url.sql` contiene la misma instrucción.

## Modelo relacional: 8 tablas

| Tabla | Propósito | Relaciones |
|---|---|---|
| `distrito` | Catálogo de distritos de Cañete. | 1:N con `atractivo` y `servicio`. |
| `categoria` | Catálogo de categorías turísticas. | 1:N con `atractivo`. |
| `atractivo` | Lugares turísticos, horarios, costo e información. | N:1 con `distrito` y `categoria`; 1:N con `visita` y `detalle_ruta`. |
| `turista` | Perfil del visitante. | 1:N con `visita`. |
| `servicio` | Hospedajes, restaurantes y agencias. | N:1 con `distrito`. |
| `ruta` | Itinerario turístico. | 1:N con `detalle_ruta`. |
| `detalle_ruta` | Tabla puente de rutas y atractivos. | N:1 con `ruta` y `atractivo`; guarda `orden_visita`. |
| `visita` | Reseña o registro de visita. | N:1 con `turista` y `atractivo`. |

```text
distrito  1 ─── N  atractivo  N ─── 1  categoria
    │                 │
    │                 ├── 1 ─── N visita N ─── 1 turista
    │                 │
    └── 1 ─── N servicio

ruta 1 ─── N detalle_ruta N ─── 1 atractivo
```

### Relación N:M de rutas

Una ruta puede contener varios atractivos y un atractivo puede aparecer en varias rutas. `detalle_ruta` resuelve esta relación y conserva el orden:

```text
ruta: “Ruta Valle y Costa”
detalle_ruta:
  orden 1 → atractivo Canotaje
  orden 2 → atractivo Incahuasi
  orden 3 → atractivo Cerro Azul
```

## Nota para entrega académica

La lógica relacional, las claves primarias y las claves foráneas están definidas en `canete_vive_360.sql`. Si se mantiene la foto de servicios, agrega también `imagen_url` como atributo opcional a la tabla `servicio` en el diagrama de base de datos para que la documentación coincida con la implementación.
