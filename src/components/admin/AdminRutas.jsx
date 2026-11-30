import RutasGrid from '../RutasGrid'

export default function AdminRutas({ rutas }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
      <div className="mb-5">
        <h2 className="text-xl font-bold text-secondary">
          Rutas Turísticas Registradas (Tabla <code>ruta</code> y{' '}
          <code>detalle_ruta</code>)
        </h2>
        <p className="text-sm text-slate-500">
          Visualización administrativa de circuitos y sus paradas ordenadas.
        </p>
      </div>
      <RutasGrid rutas={rutas} />
    </div>
  )
}
