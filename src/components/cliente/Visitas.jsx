import { useState } from 'react'

export default function Visitas({
  atractivos,
  visitas,
  onRegistrarVisita,
  turistaSesion,
  onAbrirSesionTurista,
}) {
  const hoy = new Date().toISOString().slice(0, 10)
  const [idAtractivo, setIdAtractivo] = useState('')
  const [fecha, setFecha] = useState(hoy)
  const [comentario, setComentario] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!turistaSesion) {
      onAbrirSesionTurista()
      return
    }
    setEnviando(true)
    await onRegistrarVisita({
      id_turista: turistaSesion.id_turista,
      id_atractivo: parseInt(idAtractivo, 10),
      fecha_visita: fecha,
      comentario: comentario.trim(),
    })
    setEnviando(false)
    setComentario('')
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[400px_1fr]">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
        <h2 className="text-2xl font-bold text-secondary">
          Registra tu Visita (Check-in)
        </h2>
        <p className="mt-1 mb-4 text-sm text-slate-500">
          Cuéntale a otros viajeros qué te pareció el atractivo turístico.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="mb-3 rounded-lg border border-teal-100 bg-teal-50 px-3 py-2 text-sm text-secondary">
            {turistaSesion ? (
              <>
                Reseñando como <strong>{turistaSesion.nombres} {turistaSesion.apellidos}</strong>
              </>
            ) : (
              <button type="button" onClick={onAbrirSesionTurista} className="font-semibold text-primary underline underline-offset-2">
                Inicia sesión para publicar tu reseña.
              </button>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="visita_atractivo" className="mb-1 block text-xs font-semibold text-secondary">
              Destino Visitado *
            </label>
            <select
              id="visita_atractivo"
              required
              value={idAtractivo}
              onChange={(e) => setIdAtractivo(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-primary"
              disabled={!turistaSesion}
            >
              <option value="">Seleccione destino visitado...</option>
              {atractivos.map((a) => (
                <option key={a.id_atractivo} value={a.id_atractivo}>
                  {a.nombre}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-3">
            <label htmlFor="visita_fecha" className="mb-1 block text-xs font-semibold text-secondary">
              Fecha de Visita *
            </label>
            <input
              type="date"
              id="visita_fecha"
              required
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-primary"
              disabled={!turistaSesion}
            />
          </div>

          <div className="mb-4">
            <label htmlFor="visita_comentario" className="mb-1 block text-xs font-semibold text-secondary">
              Tu Comentario / Recomendación
            </label>
            <textarea
              id="visita_comentario"
              rows={3}
              required
              value={comentario}
              onChange={(e) => setComentario(e.target.value)}
              placeholder="Ej. Hermoso paisaje, recomiendo ir por la mañana..."
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-primary"
              disabled={!turistaSesion}
            />
          </div>

          <button
            type="submit"
            disabled={enviando || !turistaSesion}
            className="w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-white transition hover:bg-primary-dark disabled:opacity-60"
          >
            {enviando ? 'Publicando…' : turistaSesion ? 'Publicar Reseña de Visita' : 'Inicia sesión para publicar'}
          </button>
        </form>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
        <h2 className="text-2xl font-bold text-secondary">
          Experiencias Recientes de Turistas
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {visitas.map((v) => (
            <div
              key={v.id_visita}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4"
            >
              <div className="mb-1.5 flex justify-between text-xs text-slate-500">
                <strong>
                  👤 {v.turista?.nombres} {v.turista?.apellidos}
                </strong>
                <span>📅 {v.fecha_visita}</span>
              </div>
              <div className="mb-1 text-sm font-bold text-primary-dark">
                📍 {v.atractivo?.nombre}
              </div>
              <p className="text-sm">
                "{v.comentario || 'Visita registrada sin comentario.'}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
