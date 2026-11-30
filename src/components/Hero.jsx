import { useEffect, useRef, useState } from 'react'
import heroBg from '../assets/hero-rafting.png'
import TextType from './TextType'

const HERO_TITLE = ['DESCUBRE TU VIAJE PERFECTO']

export default function Hero({
  query,
  onQueryChange,
  distritos,
  district,
  onDistrictChange,
  categoriaActiva,
  onCategoriaChange,
  atractivos,
  onSelectSuggestion,
  onBuscar,
}) {
  const [showSuggestions, setShowSuggestions] = useState(false)
  const wrapRef = useRef(null)

  useEffect(() => {
    const handler = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setShowSuggestions(false)
      }
    }
    document.addEventListener('click', handler)
    return () => document.removeEventListener('click', handler)
  }, [])

  const q = query.trim().toLowerCase()
  const matches = q
    ? atractivos
        .filter(
          (a) =>
            a.nombre.toLowerCase().includes(q) ||
            (a.distrito?.nombre || '').toLowerCase().includes(q) ||
            (a.categoria?.nombre || '').toLowerCase().includes(q),
        )
        .slice(0, 5)
    : []

  return (
    <section
      className="relative min-h-[560px] bg-cover bg-no-repeat bg-[center_55%] text-white sm:min-h-[620px]"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/45 via-primary-dark/28 to-slate-950/58" />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/28 via-transparent to-transparent" />
      <div className="relative flex min-h-[560px] items-center pb-14 pt-32 sm:min-h-[620px] sm:pt-36">
        <div className="mx-auto w-full max-w-3xl -translate-y-6 px-5 text-center sm:-translate-y-8">
          <span className="mb-3 inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider">
            Descubre la provincia de Cañete
          </span>
          <h2 className="mb-5 font-serif text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            <TextType
              text={HERO_TITLE}
              typingSpeed={75}
              pauseDuration={1500}
              deletingSpeed={50}
              cursorStyle="underscore"
              cursorGlide
              showCursor
              cursorColor="currentColor"
              prefixColor="currentColor"
              cursorBlinkDuration={0.5}
              cursorCharacter="_"
              prefix=""
            />
          </h2>
          <div ref={wrapRef} className="relative mx-auto max-w-3xl">
            <div className="flex flex-col items-stretch gap-2 rounded-xl border border-white/35 bg-slate-950/25 p-1.5 shadow-2xl backdrop-blur-sm md:flex-row md:items-center">
              <span className="pl-3 text-lg text-white">🔍</span>
              <input
                type="text"
                autoComplete="off"
                value={query}
                onChange={(e) => {
                  onQueryChange(e.target.value)
                  setShowSuggestions(true)
                }}
                onFocus={() => setShowSuggestions(true)}
                placeholder="Escribe un lugar (ej. Canotaje, Incahuasi, Cerro Azul, Chilca...)"
                className="flex-1 rounded-lg bg-transparent px-3 py-2.5 text-sm text-white outline-none placeholder:text-slate-100/80"
              />
              <select
                value={district}
                onChange={(e) => onDistrictChange(e.target.value)}
                className="rounded-lg border-t border-white/25 bg-transparent px-3 py-2.5 text-sm text-white outline-none md:max-w-[190px] md:border-l md:border-t-0"
              >
                <option className="text-slate-900" value="">Todos los distritos</option>
                {distritos.map((d) => (
                  <option className="text-slate-900" key={d.id_distrito} value={d.id_distrito}>
                    {d.nombre}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => {
                  setShowSuggestions(false)
                  onBuscar()
                }}
                className="rounded-lg bg-accent px-5 py-2.5 text-sm font-bold text-secondary transition hover:bg-accent-hover hover:text-white"
              >
                Buscar
              </button>
            </div>

            {showSuggestions && matches.length > 0 && (
              <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 overflow-hidden rounded-xl border border-slate-200 bg-white text-left shadow-2xl">
                {matches.map((m) => (
                  <button
                    key={m.id_atractivo}
                    type="button"
                    onClick={() => {
                      onSelectSuggestion(m.nombre)
                      setShowSuggestions(false)
                    }}
                    className="flex w-full items-center justify-between gap-3 border-b border-slate-100 px-4 py-3 text-left transition last:border-0 hover:bg-teal-50"
                  >
                    <div>
                      <strong className="text-sm text-slate-800">
                        {m.nombre}
                      </strong>
                      <br />
                      <small className="text-xs text-slate-500">
                        📍 {m.distrito?.nombre} • 🕒{' '}
                        {m.horario_atencion || '08:00 AM - 05:00 PM'}
                      </small>
                    </div>
                    <span className="whitespace-nowrap text-sm font-bold text-primary-dark">
                      {Number(m.costo_entrada) === 0
                        ? 'Gratis'
                        : 'S/ ' + Number(m.costo_entrada).toFixed(2)}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  )
}
