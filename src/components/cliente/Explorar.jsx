import DestinoCard from '../DestinoCard'
import RutasGrid from '../RutasGrid'

export default function Explorar({
  lista,
  rutas,
  rutasPersonales,
  ordenSeleccionRuta,
  onAbrirDetalle,
  onToggleRuta,
}) {
  return (
    <section className="space-y-12">
      <div>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl font-bold text-secondary">
              Destinos Turísticos de Cañete
            </h2>
            <p className="text-sm text-slate-500">
              Haz clic en <strong>"Ver ficha"</strong> para conocer horarios y
              consejos, o agrégalos a tu ruta.
            </p>
          </div>
          <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold text-slate-700">
            {lista.length} destinos disponibles
          </span>
        </div>

        {lista.length === 0 ? (
          <p className="rounded-xl bg-white p-6 text-sm text-slate-500 shadow-card">
            No se encontraron lugares turísticos con ese filtro. Intenta con otra
            búsqueda.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {lista.map((a) => (
              <DestinoCard
                key={a.id_atractivo}
                atractivo={a}
                enRuta={ordenSeleccionRuta.includes(a.id_atractivo)}
                onAbrirDetalle={onAbrirDetalle}
                onToggleRuta={onToggleRuta}
              />
            ))}
          </div>
        )}
      </div>

      <div>
        {rutasPersonales.length > 0 && (
          <div className="mb-12">
            <div className="mb-5">
              <h2 className="text-2xl font-bold text-secondary">
                Tus itinerarios guardados
              </h2>
              <p className="text-sm text-slate-500">
                Estas rutas solo se muestran en la sesión de este turista en este navegador.
              </p>
            </div>
            <RutasGrid rutas={rutasPersonales} />
          </div>
        )}
        <div className="mb-5">
          <h2 className="text-2xl font-bold text-secondary">
            Circuitos Turísticos Oficiales (Rutas Prearmadas)
          </h2>
          <p className="text-sm text-slate-500">
            Recorridos diseñados con orden secuencial de visita (
            <code>ruta</code> + <code>detalle_ruta</code>).
          </p>
        </div>
        <RutasGrid rutas={rutas} />
      </div>
    </section>
  )
}
