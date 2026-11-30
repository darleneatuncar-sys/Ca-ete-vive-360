import { IMG_FALLBACK } from '../utils/constants'

export default function DestinoCard({
  atractivo,
  enRuta,
  onAbrirDetalle,
  onToggleRuta,
}) {
  const costo = Number(atractivo.costo_entrada || 0)
  const precioTxt = costo === 0 ? 'Ingreso Libre' : `S/ ${costo.toFixed(2)}`

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition hover:-translate-y-1 hover:shadow-lg">
      <div
        className="relative h-[185px] cursor-pointer bg-slate-300"
        onClick={() => onAbrirDetalle(atractivo.id_atractivo)}
      >
        <img
          src={atractivo.imagen_url || IMG_FALLBACK}
          alt={atractivo.nombre}
          onError={(e) => {
            e.currentTarget.src = IMG_FALLBACK
          }}
          className="h-full w-full object-cover"
        />
        <span className="absolute left-3 top-3 rounded-md bg-secondary/85 px-2.5 py-1 text-[11px] font-semibold text-white">
          {atractivo.categoria?.nombre || 'Turismo'}
        </span>
        <span className="absolute bottom-3 right-3 rounded-md bg-accent px-2.5 py-1 text-xs font-extrabold text-secondary">
          {precioTxt}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <span className="text-[11px] font-bold uppercase tracking-wide text-primary">
          📍 {atractivo.distrito?.nombre || 'Cañete'}
        </span>
        <h3 className="mt-1 mb-1.5 text-lg font-bold text-secondary">
          {atractivo.nombre}
        </h3>
        <p className="mb-3 flex-1 text-sm text-slate-500">
          {atractivo.descripcion || ''}
        </p>

        <div className="mb-3 flex flex-col gap-1 rounded-lg bg-slate-50 px-3 py-2 text-xs font-semibold text-secondary">
          <span>
            🕒 {atractivo.horario_atencion || '08:00 AM - 05:00 PM'}
          </span>
          <span>
            ⏱️ Estancia: {atractivo.tiempo_estimado_hrs || 1.5} hrs
          </span>
        </div>

        <div className="grid grid-cols-[1fr_1.2fr] gap-2">
          <button
            type="button"
            onClick={() => onAbrirDetalle(atractivo.id_atractivo)}
            className="rounded-lg border border-slate-200 bg-slate-50 py-2 text-xs font-semibold text-secondary transition hover:bg-slate-200"
          >
            Ver ficha
          </button>
          <button
            type="button"
            onClick={() => onToggleRuta(atractivo.id_atractivo)}
            className={`rounded-lg border py-2 text-xs font-bold transition ${
              enRuta
                ? 'border-primary bg-primary text-white'
                : 'border-primary bg-white text-primary-dark hover:bg-primary hover:text-white'
            }`}
          >
            {enRuta ? '✓ En Mi Ruta' : '+ A Mi Ruta'}
          </button>
        </div>
      </div>
    </article>
  )
}
