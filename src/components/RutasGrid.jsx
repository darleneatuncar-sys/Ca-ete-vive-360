export default function RutasGrid({ rutas }) {
  if (!rutas.length) {
    return <p className="text-sm text-slate-500">No hay rutas registradas.</p>
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {rutas.map((r) => {
        const pasos = [...(r.detalle_ruta || [])].sort(
          (a, b) => a.orden_visita - b.orden_visita,
        )
        return (
          <div
            key={r.id_ruta}
            className="rounded-2xl border border-slate-200 border-t-4 border-t-primary bg-white p-6 shadow-card"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="rounded-full bg-teal-100 px-2.5 py-1 text-xs font-bold text-primary-dark">
                ⏱️ {r.duracion_horas} hrs totales •{' '}
                {r.nivel_dificultad || 'Turístico'}
              </span>
              <span className="text-lg font-extrabold text-accent-hover">
                S/ {Number(r.precio_paquete || 0).toFixed(2)}
              </span>
            </div>
            <h3 className="text-lg font-bold text-secondary">{r.nombre}</h3>
            <p className="mt-1 text-sm text-slate-500">{r.descripcion || ''}</p>
            <ol className="mt-4 list-inside list-decimal space-y-1 border-l-2 border-dashed border-slate-300 pl-3 text-sm">
              {pasos.map((p) => (
                <li key={p.orden_visita}>
                  <strong>Parada {p.orden_visita}:</strong>{' '}
                  {p.atractivo?.nombre || 'Destino'}
                </li>
              ))}
            </ol>
          </div>
        )
      })}
    </div>
  )
}
