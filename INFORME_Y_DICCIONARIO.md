# INFORME DEL PROYECTO: CAÑETE VIVE 360° (VERSIÓN FINAL)
**Asignatura:** Fundamentos de Base de Datos (Semana 12)  
**Carrera:** Ingeniería de Sistemas – IV Ciclo  
**Proyecto:** Plataforma Turística "Cañete Vive 360"

---

## 1. Problema, Objetivo y Usuarios (Actividad 1)
* **Problema:** Los visitantes que llegan a la provincia de Cañete (Lunahuaná, Cerro Azul, San Vicente, Pacarán, Chilca, Asia y Mala) carecen de una plataforma unificada que detalle horarios, recomendaciones, tarifas y tiempos reales de recorrido entre distritos.
* **Objetivo General:** Implementar un sistema web relacional en Supabase (PostgreSQL) con autenticación de roles (**Vista Turista** pública y **Panel Administrador** protegido por inicio de sesión), permitiendo explorar destinos, cotizar rutas con distancias y tiempos realistas entre distritos, y administrar la base de datos mediante operaciones CRUD.
* **Usuarios:**
  * **Turistas / Visitantes:** Acceden libremente al portal para explorar atractivos, armar itinerarios personalizados con cálculo de horas de viaje entre distritos y registrar sus visitas.
  * **Administradores:** Inician sesión mediante credenciales para supervisar KPIs, gestionar atractivos (CRUD), revisar rutas N:M y controlar la bitácora de visitas.
* **Validación:** Pendiente de validación formal en campo con operadores locales; el diseño responde a la problemática observada en la difusión turística de Cañete.

---

## 2. Modelo de Datos y Justificación de Atributos (Actividad 2)
Se mantienen intactas las **8 tablas exigidas en la guía** (`distrito`, `categoria`, `atractivo`, `turista`, `servicio`, `ruta`, `detalle_ruta`, `visita`) junto con todas sus claves `PK` y `FK`, agregando atributos funcionales justificados:
* En `atractivo`: `horario_atencion`, `recomendaciones`, `costo_entrada`, `tiempo_estimado_hrs` e `imagen_url`.
* En `ruta`: `precio_paquete` y `nivel_dificultad`.
* En `servicio`: `precio_referencial`.

### Relaciones Clave
* **1:N:** `distrito -> atractivo`, `distrito -> servicio`, `categoria -> atractivo`, `turista -> visita`, `atractivo -> visita`.
* **N:M:** `ruta <-> atractivo` resuelta mediante **`detalle_ruta`** con `orden_visita` y restricciones `UNIQUE(id_ruta, id_atractivo)` y `UNIQUE(id_ruta, orden_visita)`.

---

## 3. Consultas SQL, Vista e Índice (Actividad 5)
El archivo `canete_vive_360.sql` contiene:
1. **Consulta con `JOIN`:** Combina `atractivo`, `distrito` y `categoria` mostrando horarios, tarifas y tiempos estimados.
2. **Consulta con `GROUP BY` y `COUNT`:** Calcula el ranking de atractivos más visitados.
3. **Vista (`vista_resumen_atractivos`):** Consolida el directorio turístico con conteo de visitas registradas.
4. **Índices (`idx_atractivo_nombre` e `idx_atractivo_distrito`):** Optimizan las búsquedas en tiempo real y los filtros por distrito.
