import { useState } from 'react'

const distritoInicial = { id_distrito: '', nombre: '', descripcion: '' }
const categoriaInicial = { id_categoria: '', nombre: '' }

function Acciones({ onEditar, onEliminar }) {
  return (
    <div className="flex gap-2">
      <button type="button" onClick={onEditar} className="rounded-md bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800 transition hover:bg-amber-200">
        Editar
      </button>
      <button type="button" onClick={onEliminar} className="rounded-md bg-red-100 px-2.5 py-1 text-xs font-semibold text-red-700 transition hover:bg-red-200">
        Eliminar
      </button>
    </div>
  )
}

export default function AdminCatalogos({
  distritos,
  categorias,
  onGuardarDistrito,
  onEliminarDistrito,
  onGuardarCategoria,
  onEliminarCategoria,
}) {
  const [distrito, setDistrito] = useState(distritoInicial)
  const [categoria, setCategoria] = useState(categoriaInicial)
  const [guardandoDistrito, setGuardandoDistrito] = useState(false)
  const [guardandoCategoria, setGuardandoCategoria] = useState(false)

  async function submitDistrito(event) {
    event.preventDefault()
    setGuardandoDistrito(true)
    const ok = await onGuardarDistrito(
      { nombre: distrito.nombre.trim(), descripcion: distrito.descripcion.trim() || null },
      distrito.id_distrito,
    )
    setGuardandoDistrito(false)
    if (ok) setDistrito(distritoInicial)
  }

  async function submitCategoria(event) {
    event.preventDefault()
    setGuardandoCategoria(true)
    const ok = await onGuardarCategoria(
      { nombre: categoria.nombre.trim() },
      categoria.id_categoria,
    )
    setGuardandoCategoria(false)
    if (ok) setCategoria(categoriaInicial)
  }

  return (
    <div className="grid items-start gap-6 xl:grid-cols-2">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
        <h2 className="text-xl font-bold text-secondary">
          {distrito.id_distrito ? 'Editar distrito' : 'Registrar distrito'}
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Los atractivos y servicios escogen un distrito de esta tabla.
        </p>
        <form className="mt-5" onSubmit={submitDistrito}>
          <label className="block text-xs font-semibold text-secondary">
            Nombre del distrito *
            <input
              required
              value={distrito.nombre}
              onChange={(event) => setDistrito((prev) => ({ ...prev, nombre: event.target.value }))}
              placeholder="Ej. Quilmaná"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal outline-none focus:border-primary"
            />
          </label>
          <label className="mt-3 block text-xs font-semibold text-secondary">
            Descripción
            <textarea
              rows={3}
              value={distrito.descripcion}
              onChange={(event) => setDistrito((prev) => ({ ...prev, descripcion: event.target.value }))}
              placeholder="Descripción turística del distrito"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal outline-none focus:border-primary"
            />
          </label>
          <div className="mt-4 flex gap-2">
            <button type="submit" disabled={guardandoDistrito} className="rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-white transition hover:bg-primary-dark disabled:opacity-60">
              {guardandoDistrito ? 'Guardando…' : distrito.id_distrito ? 'Actualizar distrito' : 'Registrar distrito'}
            </button>
            {distrito.id_distrito && (
              <button type="button" onClick={() => setDistrito(distritoInicial)} className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-secondary transition hover:bg-slate-50">
                Cancelar
              </button>
            )}
          </div>
        </form>

        <div className="mt-7 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-xs uppercase text-slate-500">
              <tr><th className="border-b p-2">Distrito</th><th className="border-b p-2">Descripción</th><th className="border-b p-2">Acciones</th></tr>
            </thead>
            <tbody>
              {distritos.map((item) => (
                <tr key={item.id_distrito}>
                  <td className="border-b p-2 font-semibold text-secondary">{item.nombre}</td>
                  <td className="border-b p-2 text-slate-600">{item.descripcion || '—'}</td>
                  <td className="border-b p-2"><Acciones onEditar={() => setDistrito({ id_distrito: String(item.id_distrito), nombre: item.nombre, descripcion: item.descripcion || '' })} onEliminar={() => onEliminarDistrito(item.id_distrito)} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
        <h2 className="text-xl font-bold text-secondary">
          {categoria.id_categoria ? 'Editar categoría' : 'Registrar categoría'}
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Las categorías clasifican los atractivos turísticos.
        </p>
        <form className="mt-5" onSubmit={submitCategoria}>
          <label className="block text-xs font-semibold text-secondary">
            Nombre de la categoría *
            <input
              required
              value={categoria.nombre}
              onChange={(event) => setCategoria((prev) => ({ ...prev, nombre: event.target.value }))}
              placeholder="Ej. Turismo rural"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal outline-none focus:border-primary"
            />
          </label>
          <div className="mt-4 flex gap-2">
            <button type="submit" disabled={guardandoCategoria} className="rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-white transition hover:bg-primary-dark disabled:opacity-60">
              {guardandoCategoria ? 'Guardando…' : categoria.id_categoria ? 'Actualizar categoría' : 'Registrar categoría'}
            </button>
            {categoria.id_categoria && (
              <button type="button" onClick={() => setCategoria(categoriaInicial)} className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-secondary transition hover:bg-slate-50">
                Cancelar
              </button>
            )}
          </div>
        </form>

        <div className="mt-7 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-xs uppercase text-slate-500">
              <tr><th className="border-b p-2">Categoría</th><th className="border-b p-2">Acciones</th></tr>
            </thead>
            <tbody>
              {categorias.map((item) => (
                <tr key={item.id_categoria}>
                  <td className="border-b p-2 font-semibold text-secondary">{item.nombre}</td>
                  <td className="border-b p-2"><Acciones onEditar={() => setCategoria({ id_categoria: String(item.id_categoria), nombre: item.nombre })} onEliminar={() => onEliminarCategoria(item.id_categoria)} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
