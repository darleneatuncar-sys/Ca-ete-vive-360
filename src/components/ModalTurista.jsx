import { useState } from 'react'

export default function ModalTurista({ onClose, onSubmit }) {
  const [modo, setModo] = useState('ingresar')
  const [correo, setCorreo] = useState('')
  const [nombres, setNombres] = useState('')
  const [apellidos, setApellidos] = useState('')
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setEnviando(true)
    setError('')
    const resultado = await onSubmit({
      correo,
      nombres,
      apellidos,
      crear: modo === 'registro',
    })
    setEnviando(false)
    if (!resultado.ok) setError(resultado.mensaje)
  }

  function cambiarModo(nuevoModo) {
    setModo(nuevoModo)
    setError('')
  }

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-secondary/70 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="turista-title"
        onClick={(event) => event.stopPropagation()}
        className="relative w-full max-w-[430px] rounded-2xl bg-white p-6 shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-secondary/80 text-sm font-bold text-white transition hover:bg-secondary"
        >
          ×
        </button>

        <h2 id="turista-title" className="pr-8 text-xl font-bold text-secondary">
          {modo === 'ingresar' ? 'Tu viaje empieza aquí' : 'Crea tu perfil de turista'}
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          {modo === 'ingresar'
            ? 'Ingresa tu correo para continuar con tu perfil de viajero.'
            : 'Usaremos estos datos para reconocer tus reseñas y visitas.'}
        </p>

        <div className="mt-5 grid grid-cols-2 rounded-lg bg-slate-100 p-1 text-sm font-semibold">
          <button
            type="button"
            onClick={() => cambiarModo('ingresar')}
            className={`rounded-md px-3 py-2 transition ${
              modo === 'ingresar' ? 'bg-white text-secondary shadow-sm' : 'text-slate-500'
            }`}
          >
            Iniciar sesión
          </button>
          <button
            type="button"
            onClick={() => cambiarModo('registro')}
            className={`rounded-md px-3 py-2 transition ${
              modo === 'registro' ? 'bg-white text-secondary shadow-sm' : 'text-slate-500'
            }`}
          >
            Crear perfil
          </button>
        </div>

        <form className="mt-5" onSubmit={handleSubmit}>
          {modo === 'registro' && (
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block text-xs font-semibold text-secondary">
                Nombres
                <input
                  required
                  value={nombres}
                  onChange={(event) => setNombres(event.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal outline-none focus:border-primary"
                  placeholder="Tu nombre"
                />
              </label>
              <label className="block text-xs font-semibold text-secondary">
                Apellidos
                <input
                  required
                  value={apellidos}
                  onChange={(event) => setApellidos(event.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal outline-none focus:border-primary"
                  placeholder="Tus apellidos"
                />
              </label>
            </div>
          )}

          <label className="mt-3 block text-xs font-semibold text-secondary">
            Correo electrónico
            <input
              required
              type="email"
              autoComplete="email"
              value={correo}
              onChange={(event) => setCorreo(event.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal outline-none focus:border-primary"
              placeholder="nombre@correo.com"
            />
          </label>

          {error && <p className="mt-3 text-sm font-medium text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={enviando}
            className="mt-5 w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-white transition hover:bg-primary-dark disabled:cursor-wait disabled:opacity-60"
          >
            {enviando
              ? 'Guardando…'
              : modo === 'ingresar'
                ? 'Continuar como turista'
                : 'Crear mi perfil'}
          </button>
        </form>

        <p className="mt-4 text-center text-xs text-slate-500">
          Identificación local para la demostración académica; no usa contraseña.
        </p>
      </div>
    </div>
  )
}
