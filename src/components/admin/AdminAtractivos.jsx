import { useState } from 'react'
import { plantillasPrehechas } from '../../data/seed'

const FORM_INICIAL = {
  id_atractivo: '',
  nombre: '',
  id_distrito: '',
  id_categoria: '',
  costo_entrada: '10.00',
  tiempo_estimado_hrs: '1.5',
  horario_atencion: '08:30 AM - 05:00 PM',
  direccion: '',
  recomendaciones: '',
  imagen_url: '',
  descripcion: '',
}

export default function AdminAtractivos({
  atractivos,
  distritos,
  categorias,
  onGuardar,
  onEliminar,
}) {
  const [form, setForm] = useState(FORM_INICIAL)
  const [busqueda, setBusqueda] = useState('')
  const [errorImagen, setErrorImagen] = useState('')

  const editando = form.id_atractivo !== ''

  const set = (campo, valor) => setForm((f) => ({ ...f, [campo]: valor }))

  function aplicarPlantilla(idx) {
    if (idx === '') return
    const p = plantillasPrehechas[parseInt(idx, 10)]
    setForm((f) => ({
      ...f,
      nombre: p.nombre,
      id_distrito: String(p.id_distrito),
      id_categoria: String(p.id_categoria),
      costo_entrada: String(p.costo),
      tiempo_estimado_hrs: String(p.horas),
      horario_atencion: p.horario,
      direccion: p.dir,
      recomendaciones: p.rec,
      descripcion: p.desc,
      imagen_url: p.img,
    }))
  }

  function editar(a) {
    setForm({
      id_atractivo: String(a.id_atractivo),
      nombre: a.nombre,
      id_distrito: String(a.id_distrito),
      id_categoria: String(a.id_categoria),
      costo_entrada: String(a.costo_entrada ?? 0),
      tiempo_estimado_hrs: String(a.tiempo_estimado_hrs ?? 1.5),
      horario_atencion: a.horario_atencion || '',
      direccion: a.direccion || '',
      recomendaciones: a.recomendaciones || '',
      imagen_url: a.imagen_url || '',
      descripcion: a.descripcion || '',
    })
  }

  function resetear() {
    setForm(FORM_INICIAL)
    setErrorImagen('')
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

  async function handleSubmit(e) {
    e.preventDefault()
    const payload = {
      nombre: form.nombre.trim(),
      id_distrito: parseInt(form.id_distrito, 10),
      id_categoria: parseInt(form.id_categoria, 10),
      costo_entrada: parseFloat(form.costo_entrada) || 0,
      tiempo_estimado_hrs: parseFloat(form.tiempo_estimado_hrs) || 1.5,
      horario_atencion:
        form.horario_atencion.trim() || '08:30 AM - 05:00 PM',
      direccion: form.direccion.trim(),
      recomendaciones: form.recomendaciones.trim(),
      imagen_url: form.imagen_url.trim() || null,
      descripcion: form.descripcion.trim(),
    }
    const ok = await onGuardar(payload, form.id_atractivo)
    if (ok) resetear()
  }

  const q = busqueda.toLowerCase()
  const filtrados = atractivos.filter(
    (a) =>
      a.nombre.toLowerCase().includes(q) ||
      (a.distrito?.nombre || '').toLowerCase().includes(q),
  )

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[400px_1fr]">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
        <h2 className="text-xl font-bold text-secondary">
          {editando
            ? `Editando Atractivo #${form.id_atractivo}`
            : 'Registrar Nuevo Atractivo'}
        </h2>

        <div className="my-4 rounded-lg border border-dashed border-primary bg-teal-50 p-3">
          <label className="mb-1.5 block text-xs font-semibold text-secondary">
            ⚡ Autocompletar con plantilla rápida (Prueba 1 clic):
          </label>
          <select
            defaultValue=""
            onChange={(e) => {
              aplicarPlantilla(e.target.value)
              e.target.value = ''
            }}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-primary"
          >
            <option value="">
              -- Seleccionar lugar predefinido de Cañete --
            </option>
            {plantillasPrehechas.map((p, i) => (
              <option key={p.nombre} value={i}>
                {p.nombre}
              </option>
            ))}
          </select>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="mb-1 block text-xs font-semibold text-secondary">
              Nombre del Atractivo *
            </label>
            <input
              type="text"
              required
              value={form.nombre}
              onChange={(e) => set('nombre', e.target.value)}
              placeholder="Ej. Castillo Unanue"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-primary"
            />
          </div>

          <div className="mb-3 grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-secondary">
                Distrito *
              </label>
              <select
                required
                value={form.id_distrito}
                onChange={(e) => set('id_distrito', e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-primary"
              >
                <option value="">Seleccione distrito...</option>
                {distritos.map((d) => (
                  <option key={d.id_distrito} value={d.id_distrito}>
                    {d.nombre}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-secondary">
                Categoría *
              </label>
              <select
                required
                value={form.id_categoria}
                onChange={(e) => set('id_categoria', e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-primary"
              >
                <option value="">Seleccione categoría...</option>
                {categorias.map((c) => (
                  <option key={c.id_categoria} value={c.id_categoria}>
                    {c.nombre}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mb-3 grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-secondary">
                Costo Entrada (S/) *
              </label>
              <input
                type="number"
                step="0.50"
                min="0"
                required
                value={form.costo_entrada}
                onChange={(e) => set('costo_entrada', e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-secondary">
                Estancia (Horas) *
              </label>
              <input
                type="number"
                step="0.5"
                min="0.5"
                required
                value={form.tiempo_estimado_hrs}
                onChange={(e) => set('tiempo_estimado_hrs', e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-primary"
              />
            </div>
          </div>

          <div className="mb-3">
            <label className="mb-1 block text-xs font-semibold text-secondary">
              Horario de Atención
            </label>
            <input
              type="text"
              value={form.horario_atencion}
              onChange={(e) => set('horario_atencion', e.target.value)}
              placeholder="Ej. 08:00 AM - 05:00 PM"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-primary"
            />
          </div>

          <div className="mb-3">
            <label className="mb-1 block text-xs font-semibold text-secondary">
              Dirección o Referencia *
            </label>
            <input
              type="text"
              required
              value={form.direccion}
              onChange={(e) => set('direccion', e.target.value)}
              placeholder="Ej. Panamericana Sur Km 144"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-primary"
            />
          </div>

          <div className="mb-3">
            <label className="mb-1 block text-xs font-semibold text-secondary">
              Recomendaciones al Visitante
            </label>
            <input
              type="text"
              value={form.recomendaciones}
              onChange={(e) => set('recomendaciones', e.target.value)}
              placeholder="Ej. Llevar bloqueador, agua y calzado cómodo"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-primary"
            />
          </div>

          <div className="mb-3">
            <label className="mb-1 block text-xs font-semibold text-secondary">
              Fotografía del atractivo
            </label>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={cargarImagen}
              className="block w-full cursor-pointer rounded-lg border border-slate-300 bg-white text-sm text-slate-600 file:mr-3 file:cursor-pointer file:border-0 file:bg-teal-50 file:px-3 file:py-2 file:text-sm file:font-bold file:text-primary-dark hover:file:bg-teal-100"
            />
            <p className="mt-1 text-xs text-slate-500">
              PNG, JPG o WEBP · máximo 2 MB.
            </p>
            {errorImagen && <p className="mt-1 text-xs font-semibold text-red-600">{errorImagen}</p>}
            {form.imagen_url && (
              <div className="mt-3 flex items-start gap-3 rounded-xl bg-slate-50 p-3">
                <img src={form.imagen_url} alt="Vista previa de la fotografía" className="h-20 w-28 rounded-lg object-cover" />
                <div>
                  <p className="text-xs font-semibold text-secondary">Vista previa lista</p>
                  <button
                    type="button"
                    onClick={() => set('imagen_url', '')}
                    className="mt-2 text-xs font-bold text-red-600 underline underline-offset-2"
                  >
                    Quitar fotografía
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="mb-4">
            <label className="mb-1 block text-xs font-semibold text-secondary">
              Descripción Turística *
            </label>
            <textarea
              rows={2}
              required
              value={form.descripcion}
              onChange={(e) => set('descripcion', e.target.value)}
              placeholder="Reseña histórica o turística del atractivo..."
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-primary"
            />
          </div>

          <div className="flex gap-2">
            <button
              type="submit"
              className="rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-white transition hover:bg-primary-dark"
            >
              {editando ? 'Actualizar Cambios' : 'Guardar Registro'}
            </button>
            {editando && (
              <button
                type="button"
                onClick={resetear}
                className="rounded-lg bg-slate-200 px-4 py-2.5 text-sm font-bold text-secondary transition hover:bg-slate-300"
              >
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-secondary">
            Mantenimiento de Atractivos (CRUD)
          </h2>
          <input
            type="text"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar por nombre o distrito..."
            className="min-w-[220px] rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-primary"
          />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 text-left text-xs font-bold uppercase text-slate-500">
                <th className="border-b border-slate-200 p-3">ID</th>
                <th className="border-b border-slate-200 p-3">Atractivo</th>
                <th className="border-b border-slate-200 p-3">Distrito</th>
                <th className="border-b border-slate-200 p-3">Categoría</th>
                <th className="border-b border-slate-200 p-3">Tarifa / Estancia</th>
                <th className="border-b border-slate-200 p-3">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtrados.map((a) => (
                <tr key={a.id_atractivo} className="hover:bg-slate-50">
                  <td className="border-b border-slate-100 p-3">
                    #{a.id_atractivo}
                  </td>
                  <td className="border-b border-slate-100 p-3">
                    <strong>{a.nombre}</strong>
                  </td>
                  <td className="border-b border-slate-100 p-3">
                    {a.distrito?.nombre || '-'}
                  </td>
                  <td className="border-b border-slate-100 p-3">
                    {a.categoria?.nombre || '-'}
                  </td>
                  <td className="border-b border-slate-100 p-3">
                    S/ {Number(a.costo_entrada || 0).toFixed(2)} •{' '}
                    {a.tiempo_estimado_hrs}h
                  </td>
                  <td className="border-b border-slate-100 p-3">
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => editar(a)}
                        className="rounded-md bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800 transition hover:bg-amber-200"
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        onClick={() => onEliminar(a.id_atractivo)}
                        className="rounded-md bg-red-100 px-2.5 py-1 text-xs font-semibold text-red-700 transition hover:bg-red-200"
                      >
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
