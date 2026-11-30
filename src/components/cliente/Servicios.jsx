import { useState } from 'react'

export default function Servicios({ servicios }) {
  const [filtro, setFiltro] = useState('')
  const tiposServicio = [...new Set(
    servicios.map((servicio) => servicio.tipo_servicio).filter(Boolean),
  )].sort((a, b) => a.localeCompare(b, 'es'))

  const lista = filtro
    ? servicios.filter((s) => s.tipo_servicio === filtro)
    : servicios

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-secondary">
            Directorio de Servicios Turísticos
          </h2>
          <p className="text-sm text-slate-500">
            Encuentra hospedajes, restaurantes típicos y agencias autorizadas en
            Cañete.
          </p>
        </div>
        <select
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          className="min-w-[220px] rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-primary"
        >
          <option value="">Todos los rubros</option>
          {tiposServicio.map((tipo) => (
            <option key={tipo} value={tipo}>{tipo}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {lista.map((s, i) => (
          <div
            key={i}
            className="rounded-xl border border-slate-200 bg-slate-50 p-4"
          >
            {s.imagen_url && (
              <img
                src={s.imagen_url}
                alt={`Fotografía de ${s.nombre}`}
                className="mb-3 h-36 w-full rounded-lg object-cover"
              />
            )}
            <span className="rounded-full bg-teal-100 px-2.5 py-1 text-xs font-bold text-primary-dark">
              {s.tipo_servicio}
            </span>
            <h3 className="mt-2 mb-1 text-base font-bold text-secondary">
              {s.nombre}
            </h3>
            <p className="text-sm text-slate-500">
              📍 {s.distrito?.nombre} — {s.direccion}
            </p>
            <div className="mt-3 flex justify-between text-sm font-bold">
              <span>📞 {s.telefono || 'Sin teléfono'}</span>
              <span className="text-primary-dark">
                Desde S/ {Number(s.precio_referencial || 0).toFixed(2)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
