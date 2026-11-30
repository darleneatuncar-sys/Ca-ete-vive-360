export default function AdminVisitas({ visitas, onEliminarVisita }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
      <h2 className="mb-4 text-xl font-bold text-secondary">
        Control de Visitas Registradas (Tabla <code>visita</code>)
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50 text-left text-xs font-bold uppercase text-slate-500">
              <th className="border-b border-slate-200 p-3">Fecha</th>
              <th className="border-b border-slate-200 p-3">Turista</th>
              <th className="border-b border-slate-200 p-3">Atractivo Visitado</th>
              <th className="border-b border-slate-200 p-3">Comentario</th>
              <th className="border-b border-slate-200 p-3">Acción</th>
            </tr>
          </thead>
          <tbody>
            {visitas.map((v) => (
              <tr key={v.id_visita} className="hover:bg-slate-50">
                <td className="border-b border-slate-100 p-3">
                  {v.fecha_visita}
                </td>
                <td className="border-b border-slate-100 p-3">
                  {v.turista?.nombres} {v.turista?.apellidos}
                </td>
                <td className="border-b border-slate-100 p-3">
                  <strong>{v.atractivo?.nombre}</strong>
                </td>
                <td className="border-b border-slate-100 p-3">
                  {v.comentario || '-'}
                </td>
                <td className="border-b border-slate-100 p-3">
                  <button
                    type="button"
                    onClick={() => onEliminarVisita(v.id_visita)}
                    className="rounded-md bg-red-100 px-2.5 py-1 text-xs font-semibold text-red-700 transition hover:bg-red-200"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
