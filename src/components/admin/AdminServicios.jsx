import { useState } from 'react'

const FORM_INICIAL = {
  id_servicio: '',
  id_distrito: '',
  nombre: '',
  tipo_servicio: '',
  telefono: '',
  direccion: '',
  precio_referencial: '0.00',
  imagen_url: '',
}

const TIPOS_SERVICIO = [
  'Restaurante',
  'Hospedaje',
  'Agencia de Aventura',
]

export default function AdminServicios({ servicios, distritos, onGuardar, onEliminar }) {
  const [form, setForm] = useState(FORM_INICIAL)
  const [busqueda, setBusqueda] = useState('')
  const [guardando, setGuardando] = useState(false)
  const [errorImagen, setErrorImagen] = useState('')
  const editando = form.id_servicio !== ''

  const set = (campo, valor) => setForm((prev) => ({ ...prev, [campo]: valor }))

  function editar(servicio) {
    setForm({
      id_servicio: String(servicio.id_servicio),
      id_distrito: String(servicio.id_distrito || ''),
      nombre: servicio.nombre || '',
      tipo_servicio: servicio.tipo_servicio || '',
      telefono: servicio.telefono || '',
      direccion: servicio.direccion || '',
      precio_referencial: String(servicio.precio_referencial ?? 0),
      imagen_url: servicio.imagen_url || '',
    })
  }

  function cargarImagen(event) {
    const archivo = event.target.files?.[0]
    setErrorImagen('')
    if (!archivo) return
    if (!archivo.type.startsWith('image/')) {
      setErrorImagen('Selecciona un archivo de imagen válido.')
      event.target.value = ''
      return
    }
    if (archivo.size > 2 * 1024 * 1024) {
      setErrorImagen('La imagen debe pesar como máximo 2 MB.')
      event.target.value = ''
      return
    }
    const lector = new FileReader()
    lector.onload = () => set('imagen_url', String(lector.result || ''))
    lector.onerror = () => setErrorImagen('No se pudo leer la imagen. Inténtalo nuevamente.')
    lector.readAsDataURL(archivo)
  }

  async function guardar(event) {
    event.preventDefault()
    setGuardando(true)
    const payload = {
      id_distrito: Number(form.id_distrito),
      nombre: form.nombre.trim(),
      tipo_servicio: form.tipo_servicio.trim(),
      telefono: form.telefono.trim() || null,
      direccion: form.direccion.trim() || null,
      precio_referencial: Number(form.precio_referencial) || 0,
    }
    if (form.imagen_url) payload.imagen_url = form.imagen_url
    const ok = await onGuardar(
      payload,
      form.id_servicio,
    )
    setGuardando(false)
    if (ok) {
      setForm(FORM_INICIAL)
      setErrorImagen('')
    }
  }

  const termino = busqueda.trim().toLowerCase()
  const lista = servicios.filter((servicio) =>
    !termino ||
    servicio.nombre?.toLowerCase().includes(termino) ||
    servicio.tipo_servicio?.toLowerCase().includes(termino) ||
    servicio.distrito?.nombre?.toLowerCase().includes(termino),
  )

  return (
    <div className="grid items-start gap-6 xl:grid-cols-[390px_1fr]">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
        <h2 className="text-xl font-bold text-secondary">
          {editando ? `Editar servicio #${form.id_servicio}` : 'Registrar servicio turístico'}
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Completa los datos tal como están definidos en la tabla servicio.
        </p>

        <form className="mt-5" onSubmit={guardar}>
          <label className="mb-3 block text-xs font-semibold text-secondary">
            Distrito *
            <select
              required
              value={form.id_distrito}
              onChange={(event) => set('id_distrito', event.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal outline-none focus:border-primary"
            >
              <option value="">Seleccione distrito...</option>
              {distritos.map((distrito) => (
                <option key={distrito.id_distrito} value={distrito.id_distrito}>
                  {distrito.nombre}
                </option>
              ))}
            </select>
          </label>

          <label className="mb-3 block text-xs font-semibold text-secondary">
            Nombre del servicio *
            <input
              required
              value={form.nombre}
              onChange={(event) => set('nombre', event.target.value)}
              placeholder="Ej. Hotel Valle Verde"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal outline-none focus:border-primary"
            />
          </label>

          <label className="mb-3 block text-xs font-semibold text-secondary">
            Tipo de servicio *
            <select
              required
              value={form.tipo_servicio}
              onChange={(event) => set('tipo_servicio', event.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal outline-none focus:border-primary"
            >
              <option value="">Seleccione tipo...</option>
              {TIPOS_SERVICIO.map((tipo) => (
                <option key={tipo} value={tipo}>{tipo}</option>
              ))}
            </select>
          </label>

          <div className="mb-3 grid grid-cols-2 gap-3">
            <label className="block text-xs font-semibold text-secondary">
              Teléfono
              <input
                type="tel"
                value={form.telefono}
                onChange={(event) => set('telefono', event.target.value)}
                placeholder="999 999 999"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal outline-none focus:border-primary"
              />
            </label>
            <label className="block text-xs font-semibold text-secondary">
              Precio referencial (S/)
              <input
                type="number"
                min="0"
                step="0.50"
                value={form.precio_referencial}
                onChange={(event) => set('precio_referencial', event.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal outline-none focus:border-primary"
              />
            </label>
          </div>

          <label className="block text-xs font-semibold text-secondary">
            Dirección
            <input
              value={form.direccion}
              onChange={(event) => set('direccion', event.target.value)}
              placeholder="Ej. Jr. Grau 210, Lunahuaná"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal outline-none focus:border-primary"
            />
          </label>

          <div className="mt-3">
            <label className="mb-1 block text-xs font-semibold text-secondary">
              Fotografía del servicio
            </label>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={cargarImagen}
              className="block w-full cursor-pointer rounded-lg border border-slate-300 bg-white text-sm text-slate-600 file:mr-3 file:cursor-pointer file:border-0 file:bg-teal-50 file:px-3 file:py-2 file:text-sm file:font-bold file:text-primary-dark hover:file:bg-teal-100"
            />
            <p className="mt-1 text-xs text-slate-500">PNG, JPG o WEBP · máximo 2 MB.</p>
            {errorImagen && <p className="mt-1 text-xs font-semibold text-red-600">{errorImagen}</p>}
            {form.imagen_url && (
              <div className="mt-3 flex items-start gap-3 rounded-xl bg-slate-50 p-3">
                <img src={form.imagen_url} alt="Vista previa del servicio" className="h-20 w-28 rounded-lg object-cover" />
                <div>
                  <p className="text-xs font-semibold text-secondary">Vista previa lista</p>
                  <button type="button" onClick={() => set('imagen_url', '')} className="mt-2 text-xs font-bold text-red-600 underline underline-offset-2">
                    Quitar fotografía
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="mt-5 flex gap-2">
            <button type="submit" disabled={guardando} className="rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-white transition hover:bg-primary-dark disabled:opacity-60">
              {guardando ? 'Guardando…' : editando ? 'Actualizar servicio' : 'Registrar servicio'}
            </button>
            {editando && (
              <button type="button" onClick={() => { setForm(FORM_INICIAL); setErrorImagen('') }} className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-secondary transition hover:bg-slate-50">
                Cancelar
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-secondary">Servicios registrados</h2>
            <p className="mt-1 text-sm text-slate-600">{lista.length} servicios turísticos en el directorio.</p>
          </div>
          <input
            value={busqueda}
            onChange={(event) => setBusqueda(event.target.value)}
            placeholder="Buscar servicio o distrito..."
            className="min-w-[220px] rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-primary"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 text-left text-xs font-bold uppercase text-slate-500">
                <th className="border-b border-slate-200 p-3">Servicio</th>
                <th className="border-b border-slate-200 p-3">Distrito</th>
                <th className="border-b border-slate-200 p-3">Tipo</th>
                <th className="border-b border-slate-200 p-3">Contacto</th>
                <th className="border-b border-slate-200 p-3">Precio</th>
                <th className="border-b border-slate-200 p-3">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {lista.map((servicio) => (
                <tr key={servicio.id_servicio || servicio.nombre} className="hover:bg-slate-50">
                  <td className="border-b border-slate-100 p-3 font-semibold text-secondary">{servicio.nombre}</td>
                  <td className="border-b border-slate-100 p-3">{servicio.distrito?.nombre || '—'}</td>
                  <td className="border-b border-slate-100 p-3">{servicio.tipo_servicio}</td>
                  <td className="border-b border-slate-100 p-3 text-slate-600">{servicio.telefono || '—'}</td>
                  <td className="border-b border-slate-100 p-3">S/ {Number(servicio.precio_referencial || 0).toFixed(2)}</td>
                  <td className="border-b border-slate-100 p-3">
                    <div className="flex gap-1.5">
                      <button type="button" onClick={() => editar(servicio)} className="rounded-md bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800 transition hover:bg-amber-200">Editar</button>
                      <button type="button" onClick={() => onEliminar(servicio.id_servicio)} className="rounded-md bg-red-100 px-2.5 py-1 text-xs font-semibold text-red-700 transition hover:bg-red-200">Eliminar</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
