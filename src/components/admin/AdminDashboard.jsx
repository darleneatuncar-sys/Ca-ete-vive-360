export default function AdminDashboard({
  atractivos,
  rutas,
  visitas,
  servicios,
}) {
  const sumaEntradas = atractivos.reduce(
    (acc, a) => acc + Number(a.costo_entrada || 0),
    0,
  )
  const promedio = atractivos.length ? sumaEntradas / atractivos.length : 0

  const kpis = [
    { icon: '📍', value: atractivos.length, title: 'Atractivos Activos' },
    { icon: '🗺️', value: rutas.length, title: 'Rutas Registradas' },
    { icon: '🧳', value: visitas.length, title: 'Visitas Totales' },
    { icon: '🏨', value: servicios.length, title: 'Servicios Turísticos' },
    {
      icon: '💵',
      value: `S/ ${promedio.toFixed(2)}`,
      title: 'Ticket Promedio Entrada',
    },
  ]

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {kpis.map((k) => (
          <div
            key={k.title}
            className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-card"
          >
            <div className="rounded-lg bg-teal-50 p-2.5 text-2xl">{k.icon}</div>
            <div>
              <span className="block text-2xl font-extrabold text-primary-dark">
                {k.value}
              </span>
              <span className="text-xs font-semibold text-slate-500">
                {k.title}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
        <h2 className="text-xl font-bold text-secondary">
          Resumen Consolidado por Atractivo (Equivalente a{' '}
          <code>vista_resumen_atractivos</code>)
        </h2>
        <p className="mt-1 mb-4 text-sm text-slate-500">
          Indicadores calculados dinámicamente cruzando las tablas{' '}
          <code>atractivo</code>, <code>distrito</code>, <code>categoria</code> y{' '}
          <code>visita</code>.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 text-left text-xs font-bold uppercase text-slate-500">
                <th className="border-b border-slate-200 p-3">ID</th>
                <th className="border-b border-slate-200 p-3">
                  Atractivo Turístico
                </th>
                <th className="border-b border-slate-200 p-3">Distrito</th>
                <th className="border-b border-slate-200 p-3">Categoría</th>
                <th className="border-b border-slate-200 p-3">Horario</th>
                <th className="border-b border-slate-200 p-3">Entrada</th>
                <th className="border-b border-slate-200 p-3">
                  Visitas Registradas
                </th>
              </tr>
            </thead>
            <tbody>
              {atractivos.map((a) => {
                const countVisitas = visitas.filter(
                  (v) =>
                    v.atractivo?.nombre === a.nombre ||
                    v.id_atractivo === a.id_atractivo,
                ).length
                return (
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
                      {a.horario_atencion || '08:00 AM - 05:00 PM'}
                    </td>
                    <td className="border-b border-slate-100 p-3">
                      S/ {Number(a.costo_entrada || 0).toFixed(2)}
                    </td>
                    <td className="border-b border-slate-100 p-3">
                      <span className="rounded-full bg-teal-100 px-2.5 py-1 text-xs font-bold text-primary-dark">
                        {countVisitas} visitas
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
