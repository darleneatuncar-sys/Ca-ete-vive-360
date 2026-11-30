import { useEffect, useState } from 'react'
import logoCaneteVive from '../assets/canete-vive-360-logo.png'
import GooeyNav from './GooeyNav'

const CLIENTE_TABS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'explorar', label: 'Explorar' },
  { id: 'armador', label: 'Armar mi ruta' },
  { id: 'servicios', label: 'Estadía y tours' },
  { id: 'visitas', label: 'Reseña' },
]

const ADMIN_TABS = [
  { id: 'admin-dashboard', label: 'Dashboard & Estadísticas' },
  { id: 'admin-atractivos', label: 'Gestionar Atractivos (CRUD)' },
  { id: 'admin-rutas', label: 'Gestionar Rutas (N:M)' },
  { id: 'admin-visitas', label: 'Bitácora de Visitas' },
  { id: 'admin-catalogos', label: 'Distritos y Categorías' },
  { id: 'admin-servicios', label: 'Gestionar Servicios' },
]

export default function Navbar({
  rol,
  adminUser,
  activeTab,
  onTabChange,
  onCerrarSesion,
  turistaSesion,
  onAbrirSesionTurista,
  onCerrarSesionTurista,
  floating = false,
}) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const esAdmin = rol === 'admin'
  const tabs = esAdmin ? ADMIN_TABS : CLIENTE_TABS
  const navItems = tabs.map((tab) => ({ ...tab, href: '#' }))
  const activeIndex = tabs.findIndex((tab) => tab.id === activeTab)

  useEffect(() => {
    setMobileOpen(false)
  }, [activeTab, floating, esAdmin])

  useEffect(() => {
    if (!mobileOpen) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  function handleMobileTab(id) {
    onTabChange(id)
    setMobileOpen(false)
  }

  const sessionLabel = `Sesión: Administrador (${adminUser})`

  const hamburger = (
    <button
      type="button"
      onClick={() => setMobileOpen((v) => !v)}
      aria-expanded={mobileOpen}
      aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
      className={`flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 bg-slate-950/40 text-white backdrop-blur-md transition sm:hidden ${
        floating ? '' : 'border-white/20 bg-white/10'
      }`}
    >
      <span className="sr-only">Menú</span>
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        {mobileOpen ? (
          <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
        ) : (
          <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
        )}
      </svg>
    </button>
  )

  const mobilePanel = mobileOpen && (
    <div
      className={`absolute inset-x-0 top-full z-50 border-t border-white/15 px-4 pb-4 pt-3 shadow-2xl backdrop-blur-md sm:hidden ${
        floating
          ? 'bg-slate-950/90'
          : 'bg-secondary'
      }`}
    >
      <nav className="flex flex-col gap-1" aria-label="Menú móvil">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => handleMobileTab(t.id)}
            className={`rounded-lg px-3 py-3 text-left text-sm font-semibold transition ${
              activeTab === t.id
                ? 'bg-teal-500/90 text-white'
                : 'text-teal-50/90 hover:bg-white/10 hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </nav>

      {esAdmin && (
        <div className="mt-3 flex flex-col gap-2 border-t border-white/15 pt-3">
          <span className="rounded-full border border-amber-300/50 bg-amber-500/25 px-3 py-2 text-center text-xs font-bold text-amber-200">
            {sessionLabel}
          </span>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false)
              onCerrarSesion()
            }}
            className="rounded-lg border border-red-300/40 bg-red-500/20 px-3 py-2.5 text-xs font-bold text-red-200 transition hover:bg-red-600 hover:text-white"
          >
            Salir de Admin
          </button>
        </div>
      )}
      {!esAdmin && (
        <div className="mt-3 border-t border-white/15 pt-3">
          {turistaSesion ? (
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onCerrarSesionTurista()
              }}
              className="w-full rounded-lg border border-teal-300/40 bg-teal-500/20 px-3 py-2.5 text-xs font-bold text-teal-50 transition hover:bg-teal-500 hover:text-white"
            >
              Salir de {turistaSesion.nombres}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onAbrirSesionTurista()
              }}
              className="w-full rounded-lg bg-teal-500 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-teal-400"
            >
              Iniciar sesión
            </button>
          )}
        </div>
      )}
    </div>
  )

  if (floating) {
    return (
      <header className="absolute inset-x-0 top-0 z-40">
        <div className="relative mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-4 py-3 sm:grid sm:grid-cols-[auto_1fr_auto] sm:px-7">
          <div className="flex items-center gap-3">
            <img
              src={logoCaneteVive}
              alt="Cañete Vive 360°"
              className="h-9 w-auto brightness-0 invert drop-shadow-[0_1px_2px_rgba(15,23,42,0.4)] sm:h-11"
            />
          </div>

          <div className="hidden max-w-full justify-self-center sm:absolute sm:left-1/2 sm:block sm:-translate-x-1/2">
            <GooeyNav
              items={navItems}
              initialActiveIndex={0}
              activeIndex={activeIndex}
              theme="dark"
              size="md"
              frame
              particleCount={15}
              spread={56}
              animationTime={600}
              timeVariance={300}
              gooeyness={0.5}
              wobble={0.5}
              hoverEffect
              onChange={(_, item) => onTabChange(item.id)}
            />
          </div>

          <div className="sm:hidden">{hamburger}</div>
          {mobilePanel}
        </div>
        <div className="absolute right-5 top-3 hidden sm:block">
          {turistaSesion ? (
            <button
              type="button"
              onClick={onCerrarSesionTurista}
              className="rounded-lg border border-teal-300/40 bg-teal-500/20 px-3 py-1.5 text-xs font-bold text-teal-50 backdrop-blur-sm transition hover:bg-teal-500 hover:text-white"
            >
              Salir de {turistaSesion.nombres}
            </button>
          ) : (
            <button
              type="button"
              onClick={onAbrirSesionTurista}
              className="rounded-lg bg-teal-500 px-3 py-1.5 text-xs font-bold text-white shadow-lg shadow-teal-950/20 transition hover:bg-teal-400"
            >
              Iniciar sesión
            </button>
          )}
        </div>
      </header>
    )
  }

  return (
    <header className="sticky top-0 z-40 bg-secondary text-white shadow-xl">
      <div className="relative mx-auto max-w-7xl">
        <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-3">
            <img
              src={logoCaneteVive}
              alt="Cañete Vive 360°"
              className="h-9 w-auto brightness-0 invert sm:h-10"
            />
          </div>

          {esAdmin && (
            <div className="hidden flex-wrap items-center gap-2 sm:flex">
              <span className="rounded-full border border-amber-300/50 bg-amber-500/25 px-3 py-1.5 text-xs font-bold text-amber-200">
                {sessionLabel}
              </span>
              <button
                type="button"
                onClick={onCerrarSesion}
                className="rounded-lg border border-red-300/40 bg-red-500/20 px-3 py-1.5 text-xs font-bold text-red-200 transition hover:bg-red-600 hover:text-white"
              >
                Salir de Admin
              </button>
            </div>
          )}
          {!esAdmin && (
            <div className="hidden sm:block">
              {turistaSesion ? (
                <button
                  type="button"
                  onClick={onCerrarSesionTurista}
                  className="rounded-lg border border-teal-300/40 bg-teal-500/20 px-3 py-1.5 text-xs font-bold text-teal-100 transition hover:bg-teal-500 hover:text-white"
                >
                  Salir de {turistaSesion.nombres}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onAbrirSesionTurista}
                  className="rounded-lg bg-teal-500 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-teal-400"
                >
                  Iniciar sesión
                </button>
              )}
            </div>
          )}
          <div className="sm:hidden">{hamburger}</div>
          {mobilePanel}
        </div>

        <div className="hidden border-t border-white/10 bg-slate-800 px-3 py-2 sm:block sm:px-5">
          <GooeyNav
            items={navItems}
            initialActiveIndex={0}
            activeIndex={activeIndex}
            theme="dark"
            size="md"
            particleCount={15}
            spread={56}
            animationTime={600}
            timeVariance={300}
            gooeyness={0.5}
            wobble={0.5}
            hoverEffect
            onChange={(_, item) => onTabChange(item.id)}
          />
        </div>
      </div>
    </header>
  )
}
