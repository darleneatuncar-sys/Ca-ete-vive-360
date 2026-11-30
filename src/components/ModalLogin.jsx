import { useState } from 'react'

export default function ModalLogin({ onClose, onLogin, standalone = false }) {
  const [usuario, setUsuario] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    const ok = onLogin(usuario.trim(), password.trim())
    if (!ok) setError(true)
  }

  return (
    <div
      onClick={standalone ? undefined : onClose}
      className={standalone
        ? 'flex min-h-screen items-center justify-center bg-[#e8f3ef] p-4'
        : 'fixed inset-0 z-[200] flex items-center justify-center bg-secondary/70 p-4'}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[410px] overflow-y-auto rounded-2xl bg-white shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-secondary/80 text-sm font-bold text-white"
        >
          <span className="sr-only">Volver al portal</span>✕
        </button>
        <div className="p-6">
          <div className="mb-5 text-center">
            <span className="mb-2 inline-block rounded-xl bg-gradient-to-br from-primary to-accent px-2.5 py-1.5 text-lg font-extrabold text-white">
              360°
            </span>
            <h1 className="text-xl font-bold text-secondary">
              Acceso de administración
            </h1>
            <p className="text-sm text-slate-500">
              Ingresa tus credenciales de administrador para gestionar los
              atractivos y registros de Cañete Vive 360°.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="loginUsuario" className="mb-1 block text-xs font-semibold text-secondary">
                Usuario Administrador *
              </label>
              <input
                type="text"
                id="loginUsuario"
                required
                value={usuario}
                onChange={(e) => {
                  setUsuario(e.target.value)
                  setError(false)
                }}
                placeholder="admin"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-primary"
              />
            </div>
            <div className="mb-3">
              <label htmlFor="loginPassword" className="mb-1 block text-xs font-semibold text-secondary">
                Contraseña *
              </label>
              <input
                type="password"
                id="loginPassword"
                required
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  setError(false)
                }}
                placeholder="••••••"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-primary"
              />
            </div>
            {error && (
              <p className="mb-3 text-center text-sm font-semibold text-red-600">
                ❌ Usuario o contraseña incorrectos.
              </p>
            )}
            <button
              type="submit"
              className="w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-white transition hover:bg-primary-dark"
            >
              Ingresar al Panel Administrador
            </button>
          </form>

          <p className="mt-4 text-center text-xs text-slate-500">
            Acceso local para la demostración académica.
          </p>
        </div>
      </div>
    </div>
  )
}
