import { useMemo, useState } from 'react'
import { calcularMinutosEntreAtractivos, formatearMinutos } from '../../utils/tiempos'

export default function Armador({
  atractivos,
  orden,
  onToggle,
  viajeros,
  setViajeros,
  modo,
  setModo,
  onGuardarRuta,
}) {
  const [nombre, setNombre] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [guardando, setGuardando] = useState(false)

  const viajerosNum = Math.max(1, parseInt(viajeros, 10) || 1)
  const extraMin = modo === 'holgado' ? 15 : 0

  const seleccionados = useMemo(
    () =>
      orden
        .map((id) => atractivos.find((a) => a.id_atractivo === id))
        .filter(Boolean),
    [orden, atractivos],
  )

  const metricas = useMemo(() => {
    let horasVisitas = 0
    let totalMinutosTraslado = 0
    let costoPersona = 0

    seleccionados.forEach((a, idx) => {
      horasVisitas += Number(a.tiempo_estimado_hrs || 1.5)
      costoPersona += Number(a.costo_entrada || 0)
      if (idx < seleccionados.length - 1) {
        totalMinutosTraslado += calcularMinutosEntreAtractivos(
          a,
          seleccionados[idx + 1],
          extraMin,
        )
      }
    })

    return {
      horasVisitas,
      totalMinutosTraslado,
      horasTotales: horasVisitas + totalMinutosTraslado / 60,
      presupuestoTotal: costoPersona * viajerosNum,
    }
  }, [seleccionados, extraMin, viajerosNum])

  async function handleSubmit(e) {
    e.preventDefault()
    setGuardando(true)
    const ok = await onGuardarRuta({ nombre, descripcion })
    setGuardando(false)
    if (ok) {
      setNombre('')
      setDescripcion('')
    }
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1.15fr_1fr]">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
        <h2 className="text-2xl font-bold text-secondary">
          1. Elige tus destinos en orden de visita
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          El sistema calcula automáticamente el{' '}
          <strong>tiempo real de viaje en carretera</strong> entre un distrito y
          otro (por ejemplo, de Chilca a Lunahuaná toma ~1h 55m, mientras que
          dentro de Lunahuaná son ~15 min).
        </p>

        <div className="my-4 grid gap-3 rounded-lg border border-teal-200 bg-teal-50 p-3.5 sm:grid-cols-[1fr_1.6fr]">
          <div>
            <label htmlFor="numViajeros" className="mb-1 block text-xs font-semibold text-secondary">
              👥 Número de viajeros:
            </label>
            <input
              type="number"
              id="numViajeros"
              value={viajeros}
              min={1}
              max={30}
              onChange={(e) => setViajeros(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-primary"
            />
          </div>
          <div>
            <label htmlFor="modoTraslado" className="mb-1 block text-xs font-semibold text-secondary">
              🚘 Ritmo de viaje / paradas:
            </label>
            <select
              id="modoTraslado"
              value={modo}
              onChange={(e) => setModo(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-primary"
            >
              <option value="directo">
                Auto particular (Tiempo base carretera)
              </option>
              <option value="holgado">
                Turístico / Bus (+15 min extra por tramo para fotos/descanso)
              </option>
            </select>
          </div>
        </div>

        <div className="space-y-2.5">
          {atractivos.map((a) => {
            const pos = orden.indexOf(a.id_atractivo)
            return (
              <label
                key={a.id_atractivo}
                className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-200 px-3.5 py-3 transition hover:bg-slate-50"
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={pos > -1}
                    onChange={() => onToggle(a.id_atractivo)}
                    className="h-[18px] w-[18px] accent-primary"
                  />
                  <div>
                    <strong className="text-sm text-secondary">{a.nombre}</strong>
                    {pos > -1 && (
                      <span className="ml-2 rounded-full bg-teal-100 px-2 py-0.5 text-[11px] font-bold text-primary-dark">
                        Parada #{pos + 1}
                      </span>
                    )}
                    <br />
                    <small className="text-xs text-slate-500">
                      📍 {a.distrito?.nombre} • ⏱️ Estancia:{' '}
                      {a.tiempo_estimado_hrs} hrs
                    </small>
                  </div>
                </div>
                <strong className="whitespace-nowrap text-sm text-primary-dark">
                  S/ {Number(a.costo_entrada || 0).toFixed(2)}
                </strong>
              </label>
            )
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card lg:sticky lg:top-24">
        <h2 className="text-2xl font-bold text-secondary">
          2. Cronograma y Presupuesto en Vivo
        </h2>

        <div className="my-4 grid grid-cols-3 gap-2.5">
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-2 py-3 text-center">
            <span className="block text-[11px] font-semibold text-slate-500">
              🏛️ En Atractivos
            </span>
            <strong className="text-lg text-secondary">
              {metricas.horasVisitas.toFixed(1)} hrs
            </strong>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-2 py-3 text-center">
            <span className="block text-[11px] font-semibold text-slate-500">
              🛣️ Viaje / Traslados
            </span>
            <strong className="text-lg text-secondary">
              {formatearMinutos(metricas.totalMinutosTraslado)}
            </strong>
          </div>
          <div className="rounded-xl border border-primary bg-teal-50 px-2 py-3 text-center">
            <span className="block text-[11px] font-semibold text-slate-500">
              ⏱️ Duración Total
            </span>
            <strong className="text-lg text-secondary">
              {metricas.horasTotales.toFixed(1)} hrs
            </strong>
          </div>
        </div>

        <div className="mb-4 flex items-center justify-between rounded-xl border border-amber-300 bg-amber-50 px-4 py-3">
          <span className="text-sm">
            💰 Presupuesto Entradas ({viajerosNum} pers.):
          </span>
          <strong className="text-xl text-amber-700">
            S/ {metricas.presupuestoTotal.toFixed(2)}
          </strong>
        </div>

        <div className="max-h-[310px] overflow-y-auto rounded-xl border border-slate-200 bg-slate-50 p-4 scrollbar-thin">
          {seleccionados.length === 0 ? (
            <p className="text-sm text-slate-500">
              Selecciona al menos un atractivo a la izquierda para calcular los
              tiempos de visita y traslado realistas.
            </p>
          ) : (
            seleccionados.map((s, index) => {
              const sig = seleccionados[index + 1]
              const minsTramo = sig
                ? calcularMinutosEntreAtractivos(s, sig, extraMin)
                : null
              const mismoDistrito = sig && s.id_distrito === sig.id_distrito
              const etiquetaTramo =
                mismoDistrito
                  ? `Traslado interno en ${s.distrito?.nombre}`
                  : `Viaje en ruta: ${s.distrito?.nombre} → ${sig?.distrito?.nombre}`
              return (
                <div key={s.id_atractivo}>
                  <div className="border-b border-slate-200 py-1.5 text-sm">
                    <strong>
                      {index + 1}. {s.nombre}
                    </strong>{' '}
                    ({s.distrito?.nombre})<br />
                    <span className="text-slate-500">
                      ⏱️ Estancia: {s.tiempo_estimado_hrs} hrs • 💵 Entradas: S/{' '}
                      {(Number(s.costo_entrada) * viajerosNum).toFixed(2)}
                    </span>
                  </div>
                  {sig && (
                    <div className="my-1.5 rounded-md bg-sky-100 px-2.5 py-1.5 text-xs text-sky-700">
                      🚗 {etiquetaTramo}:{' '}
                      <strong>+{formatearMinutos(minsTramo)}</strong>
                    </div>
                  )}
                </div>
              )
            })
          )}
        </div>

        <hr className="my-5 border-slate-200" />

        <form onSubmit={handleSubmit}>
          <h3 className="text-lg font-bold text-secondary">
            Guarda tu itinerario
          </h3>
          <div className="mt-3">
            <label htmlFor="nuevaRutaNombre" className="mb-1 block text-xs font-semibold text-secondary">
              Nombre de tu ruta *
            </label>
            <input
              type="text"
              id="nuevaRutaNombre"
              required
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej. Ruta Costa y Valle: Cerro Azul a Lunahuaná"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-primary"
            />
          </div>
          <div className="mt-3">
            <label htmlFor="nuevaRutaDesc" className="mb-1 block text-xs font-semibold text-secondary">
              Notas o descripción
            </label>
            <input
              type="text"
              id="nuevaRutaDesc"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              placeholder="Salida 8:00 AM por Panamericana Sur y desvío Imperial..."
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-primary"
            />
          </div>
          <button
            type="submit"
            disabled={guardando}
            className="mt-3 w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-white transition hover:bg-primary-dark disabled:opacity-60"
          >
            {guardando ? 'Guardando…' : 'Guardar itinerario'}
          </button>
        </form>
      </div>
    </div>
  )
}
