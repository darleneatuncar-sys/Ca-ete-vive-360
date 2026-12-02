import { IMG_FALLBACK } from '../utils/constants'

export default function ModalDetalle({ atractivo, enRuta, onClose, onToggleRuta }) {
  if (!atractivo) return null

  const latitud = Number(atractivo.latitud)
  const longitud = Number(atractivo.longitud)
  // 0,0 suele ser el valor vacío heredado de datos antiguos, no una ubicación
  // turística real. En ese caso se usa la dirección registrada por el admin.
  const tieneCoordenadas =
    Number.isFinite(latitud) &&
    Number.isFinite(longitud) &&
    latitud >= -90 &&
    latitud <= 90 &&
    longitud >= -180 &&
    longitud <= 180 &&
    !(latitud === 0 && longitud === 0)
  const destinoMapa = tieneCoordenadas
    ? `${latitud},${longitud}`
    : [atractivo.nombre, atractivo.direccion, atractivo.distrito?.nombre, 'Cañete, Perú']
        .filter(Boolean)
        .join(', ')
  const mapaEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(destinoMapa)}&z=15&output=embed`
  const rutaGoogleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destinoMapa)}&travelmode=driving`

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-secondary/70 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-[620px] overflow-y-auto rounded-2xl bg-white shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-secondary/80 text-sm font-bold text-white"
        >
          ✕
        </button>

        <img
          src={atractivo.imagen_url || IMG_FALLBACK}
          alt={atractivo.nombre}
          onError={(e) => {
            e.currentTarget.src = IMG_FALLBACK
          }}
          className="h-[230px] w-full object-cover"
        />

        <div className="p-6">
          <div className="mb-2 flex gap-2">
            <span className="rounded-full bg-teal-100 px-2.5 py-1 text-xs font-bold text-primary-dark">
              📍 {atractivo.distrito?.nombre || 'Cañete'}
            </span>
            <span className="rounded-full bg-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700">
              {atractivo.categoria?.nombre || 'Turismo'}
            </span>
          </div>

          <h2 className="text-2xl font-bold text-secondary">
            {atractivo.nombre}
          </h2>
          <p className="mt-2 mb-4 text-sm text-slate-700">
            {atractivo.descripcion ||
              'Destino turístico destacado de Cañete.'}
          </p>

          <div className="mb-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm">
              <strong className="mb-0.5 block text-primary-dark">
                🕒 Horario de Atención
              </strong>
              <span>{atractivo.horario_atencion || '08:00 AM - 05:00 PM'}</span>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm">
              <strong className="mb-0.5 block text-primary-dark">
                ⏱️ Tiempo Sugerido
              </strong>
              <span>{atractivo.tiempo_estimado_hrs || 1.5} horas aprox.</span>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm">
              <strong className="mb-0.5 block text-primary-dark">
                💵 Costo de Entrada
              </strong>
              <span>
                {Number(atractivo.costo_entrada) === 0
                  ? 'Ingreso Libre'
                  : `S/ ${Number(atractivo.costo_entrada).toFixed(2)}`}
              </span>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm">
              <strong className="mb-0.5 block text-primary-dark">
                📍 Dirección / Referencia
              </strong>
              <span>{atractivo.direccion || 'Provincia de Cañete'}</span>
            </div>
          </div>

          <div className="mb-5 rounded-lg border-l-4 border-accent bg-amber-50 px-4 py-3 text-sm">
            <strong>💡 Recomendaciones para tu visita:</strong>
            <p>
              {atractivo.recomendaciones ||
                'Llevar ropa cómoda, bloqueador solar y cámara fotográfica.'}
            </p>
          </div>

          <section className="mb-5 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
            <div className="flex items-center justify-between gap-3 px-4 py-3">
              <div>
                <h3 className="text-sm font-bold text-secondary">Ubicación del atractivo</h3>
                <p className="text-xs text-slate-600">Usa el mapa para orientarte y planificar cómo llegar.</p>
              </div>
              <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-primary" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s7-5.2 7-12A7 7 0 1 0 5 9c0 6.8 7 12 7 12Z" />
                <circle cx="12" cy="9" r="2.25" />
              </svg>
            </div>
            <iframe
              title={`Mapa de ${atractivo.nombre}`}
              src={mapaEmbedUrl}
              className="h-52 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="p-3">
              <a
                href={rutaGoogleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center rounded-lg border border-primary bg-white px-4 py-2.5 text-sm font-bold text-primary transition hover:bg-teal-50"
              >
                Abrir ruta en Google Maps
              </a>
            </div>
          </section>

          <button
            type="button"
            onClick={() => {
              onToggleRuta(atractivo.id_atractivo)
              onClose()
            }}
            className="w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-white transition hover:bg-primary-dark"
          >
            {enRuta
              ? '✓ Ya está en tu itinerario (Quitar)'
              : '+ Agregar este destino a Mi Ruta'}
          </button>
        </div>
      </div>
    </div>
  )
}
