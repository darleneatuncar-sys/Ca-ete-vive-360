import { IMG_FALLBACK } from '../utils/constants'

export default function ModalDetalle({ atractivo, enRuta, onClose, onToggleRuta }) {
  if (!atractivo) return null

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
