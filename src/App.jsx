import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ADMIN_CREDENTIALS,
  supabase,
  usandoModoDemo,
} from './lib/supabase'
import {
  atractivosSeed,
  categoriasSeed,
  distritosSeed,
  ordenSeleccionRutaInicial,
  rutasSeed,
  serviciosSeed,
  turistasSeed,
  visitasSeed,
} from './data/seed'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Explorar from './components/cliente/Explorar'
import Armador from './components/cliente/Armador'
import Servicios from './components/cliente/Servicios'
import Visitas from './components/cliente/Visitas'
import AdminDashboard from './components/admin/AdminDashboard'
import AdminAtractivos from './components/admin/AdminAtractivos'
import AdminRutas from './components/admin/AdminRutas'
import AdminVisitas from './components/admin/AdminVisitas'
import AdminCatalogos from './components/admin/AdminCatalogos'
import AdminServicios from './components/admin/AdminServicios'
import ModalLogin from './components/ModalLogin'
import ModalTurista from './components/ModalTurista'
import ConfirmDialog from './components/ConfirmDialog'
import ModalDetalle from './components/ModalDetalle'
import LandingIntro from './components/LandingIntro'
import { calcularMinutosEntreAtractivos } from './utils/tiempos'
import logoCaneteVive from './assets/canete-vive-360-logo.png'

const num = (v) => (v == null ? v : Number(v))

const normalizeDistritos = (rows) =>
  rows.map((r) => ({ ...r, id_distrito: num(r.id_distrito) }))

const normalizeCategorias = (rows) =>
  rows.map((r) => ({ ...r, id_categoria: num(r.id_categoria) }))

const normalizeAtractivos = (rows) =>
  rows.map((r) => ({
    ...r,
    id_atractivo: num(r.id_atractivo),
    id_distrito: num(r.id_distrito),
    id_categoria: num(r.id_categoria),
    costo_entrada: num(r.costo_entrada),
    tiempo_estimado_hrs: num(r.tiempo_estimado_hrs),
  }))

const normalizeRutas = (rows) =>
  rows.map((r) => ({
    ...r,
    id_ruta: num(r.id_ruta),
    duracion_horas: num(r.duracion_horas),
    precio_paquete: num(r.precio_paquete),
    detalle_ruta: [...(r.detalle_ruta || [])]
      .sort((a, b) => a.orden_visita - b.orden_visita)
      .map((d) => ({
        ...d,
        id_atractivo: num(d.id_atractivo),
        orden_visita: num(d.orden_visita),
      })),
  }))

const normalizeTuristas = (rows) =>
  rows.map((r) => ({ ...r, id_turista: num(r.id_turista) }))

const normalizeVisitas = (rows) =>
  rows.map((r) => ({
    ...r,
    id_visita: num(r.id_visita),
    id_turista: num(r.id_turista),
    id_atractivo: num(r.id_atractivo),
  }))

const normalizeServicios = (rows) =>
  rows.map((r) => ({
    ...r,
    id_servicio: num(r.id_servicio),
    id_distrito: num(r.id_distrito),
    precio_referencial: num(r.precio_referencial),
  }))

export default function App() {
  // Datos (se inicializan con datos semilla y luego se sincronizan con Supabase)
  const [distritos, setDistritos] = useState(distritosSeed)
  const [categorias, setCategorias] = useState(categoriasSeed)
  const [atractivos, setAtractivos] = useState(atractivosSeed)
  const [rutas, setRutas] = useState(rutasSeed)
  const [turistas, setTuristas] = useState(turistasSeed)
  const [visitas, setVisitas] = useState(visitasSeed)
  const [servicios, setServicios] = useState(serviciosSeed)

  // Sesión / rol
  const [rol, setRol] = useState('cliente')
  const [adminUser, setAdminUser] = useState('Admin')
  const [activeClienteTab, setActiveClienteTab] = useState('explorar')
  const [activeAdminTab, setActiveAdminTab] = useState('admin-dashboard')
  const [mostrarPortada, setMostrarPortada] = useState(true)
  const [enRutaAdmin, setEnRutaAdmin] = useState(
    () => window.location.pathname === '/admin',
  )
  const [turistaSesion, setTuristaSesion] = useState(null)

  // Modales
  const [detalleId, setDetalleId] = useState(null)
  const [sesionTuristaOpen, setSesionTuristaOpen] = useState(false)
  const [notificacion, setNotificacion] = useState(null)
  const [confirmacion, setConfirmacion] = useState(null)
  const temporizadorNotificacion = useRef(null)

  // Armador de rutas
  const [orden, setOrden] = useState(ordenSeleccionRutaInicial)
  const [modo, setModo] = useState('holgado')
  const [viajeros, setViajeros] = useState('2')

  // Búsqueda (cliente)
  const [query, setQuery] = useState('')
  const [district, setDistrict] = useState('')
  const [categoriaChip, setCategoriaChip] = useState('')

  // --------------------------------------------------------------------------
  // Sincronización con Supabase
  // --------------------------------------------------------------------------
  async function sincronizarDesdeSupabase() {
    if (usandoModoDemo || !supabase) return
    try {
      const [dRes, cRes, aRes, rRes, tRes, vRes, sRes] = await Promise.all([
        supabase.from('distrito').select('*').order('nombre'),
        supabase.from('categoria').select('*').order('nombre'),
        supabase
          .from('atractivo')
          .select('*, distrito(nombre), categoria(nombre)')
          .order('id_atractivo', { ascending: false }),
        supabase
          .from('ruta')
          .select('*, detalle_ruta(orden_visita, atractivo(nombre))')
          .order('id_ruta', { ascending: false }),
        supabase.from('turista').select('*').order('nombres'),
        supabase
          .from('visita')
          .select('*, turista(nombres, apellidos), atractivo(nombre)')
          .order('fecha_visita', { ascending: false }),
        supabase.from('servicio').select('*, distrito(nombre)').order('nombre'),
      ])

      if (dRes.data?.length) setDistritos(normalizeDistritos(dRes.data))
      if (cRes.data?.length) setCategorias(normalizeCategorias(cRes.data))
      if (aRes.data) setAtractivos(normalizeAtractivos(aRes.data))
      if (rRes.data) setRutas(normalizeRutas(rRes.data))
      if (tRes.data?.length) setTuristas(normalizeTuristas(tRes.data))
      if (vRes.data) setVisitas(normalizeVisitas(vRes.data))
      if (sRes.data) setServicios(normalizeServicios(sRes.data))
    } catch (err) {
      console.error('Error sincronizando con Supabase:', err)
    }
  }

  useEffect(() => {
    const savedRole = sessionStorage.getItem('canete_role')
    const savedUser = sessionStorage.getItem('canete_admin_user') || 'admin'
    if (window.location.pathname === '/admin' && savedRole === 'admin') {
      setRol('admin')
      setAdminUser(savedUser)
      setActiveAdminTab('admin-dashboard')
    }
    try {
      const savedTurista = sessionStorage.getItem('canete_turista_session')
      if (savedTurista) setTuristaSesion(JSON.parse(savedTurista))
    } catch {
      sessionStorage.removeItem('canete_turista_session')
    }
    sincronizarDesdeSupabase()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(
    () => () => window.clearTimeout(temporizadorNotificacion.current),
    [],
  )

  // --------------------------------------------------------------------------
  // Sesión
  // --------------------------------------------------------------------------
  function login(usuario, password) {
    if (
      usuario === ADMIN_CREDENTIALS.user &&
      password === ADMIN_CREDENTIALS.pass
    ) {
      sessionStorage.setItem('canete_role', 'admin')
      sessionStorage.setItem('canete_admin_user', usuario)
      setRol('admin')
      setAdminUser(usuario)
      setActiveAdminTab('admin-dashboard')
      return true
    }
    return false
  }

  function cerrarSesionAdmin() {
    sessionStorage.removeItem('canete_role')
    sessionStorage.removeItem('canete_admin_user')
    setRol('cliente')
    setActiveClienteTab('explorar')
    setMostrarPortada(true)
    window.history.pushState({}, '', '/')
    setEnRutaAdmin(false)
    window.scrollTo({ top: 0 })
  }

  function volverAlPortal() {
    window.history.pushState({}, '', '/')
    setEnRutaAdmin(false)
    setMostrarPortada(true)
    setRol('cliente')
    window.scrollTo({ top: 0 })
  }

  async function iniciarSesionTurista({ correo, nombres, apellidos, crear }) {
    const correoNormalizado = correo.trim().toLowerCase()
    let perfil

    if (!usandoModoDemo && supabase) {
      const { data: existente, error: errorBusqueda } = await supabase
        .from('turista')
        .select('*')
        .eq('correo', correoNormalizado)
        .maybeSingle()

      if (errorBusqueda) {
        return { ok: false, mensaje: 'No se pudo verificar el correo. Inténtalo nuevamente.' }
      }

      if (existente) {
        perfil = normalizeTuristas([existente])[0]
      } else if (!crear) {
        return { ok: false, mensaje: 'No encontramos ese correo. Crea tu perfil para continuar.' }
      } else {
        const { data: creado, error } = await supabase
          .from('turista')
          .insert({
            nombres: nombres.trim(),
            apellidos: apellidos.trim(),
            correo: correoNormalizado,
          })
          .select()
          .single()

        if (error) {
          return { ok: false, mensaje: 'No se pudo crear tu perfil. Revisa los datos e inténtalo otra vez.' }
        }
        perfil = normalizeTuristas([creado])[0]
        setTuristas((prev) => [perfil, ...prev])
      }
    } else {
      const existente = turistas.find(
        (turista) => turista.correo?.toLowerCase() === correoNormalizado,
      )
      if (existente) {
        perfil = existente
      } else if (!crear) {
        return { ok: false, mensaje: 'No encontramos ese correo. Crea tu perfil para continuar.' }
      } else {
        perfil = {
          id_turista: Date.now(),
          nombres: nombres.trim(),
          apellidos: apellidos.trim(),
          correo: correoNormalizado,
        }
        setTuristas((prev) => [perfil, ...prev])
      }
    }

    sessionStorage.setItem('canete_turista_session', JSON.stringify(perfil))
    setTuristaSesion(perfil)
    setSesionTuristaOpen(false)
    return { ok: true, perfil }
  }

  function cerrarSesionTurista() {
    sessionStorage.removeItem('canete_turista_session')
    setTuristaSesion(null)
  }

  function mostrarExito(mensaje) {
    window.clearTimeout(temporizadorNotificacion.current)
    setNotificacion({ mensaje, tipo: 'exito' })
    temporizadorNotificacion.current = window.setTimeout(
      () => setNotificacion(null),
      4200,
    )
  }

  function mostrarError(mensaje) {
    window.clearTimeout(temporizadorNotificacion.current)
    setNotificacion({ mensaje, tipo: 'error' })
    temporizadorNotificacion.current = window.setTimeout(
      () => setNotificacion(null),
      5200,
    )
  }

  function solicitarConfirmacion(titulo, mensaje, alConfirmar) {
    setConfirmacion({ titulo, mensaje, alConfirmar })
  }

  function handleTabChange(tabId) {
    if (rol === 'admin') setActiveAdminTab(tabId)
    else if (tabId === 'inicio') {
      setMostrarPortada(true)
      requestAnimationFrame(() => {
        window.scrollTo({
          top: 0,
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
            ? 'auto'
            : 'smooth',
        })
      })
      return
    }
    else {
      setActiveClienteTab(tabId)
      setMostrarPortada(false)
    }

    requestAnimationFrame(() => {
      document.getElementById('contenido-principal')?.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'auto'
          : 'smooth',
        block: 'start',
      })
    })
  }

  // --------------------------------------------------------------------------
  // Armador de rutas
  // --------------------------------------------------------------------------
  function toggleDestinoEnRuta(id) {
    setOrden((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    )
  }

  async function guardarRuta({ nombre, descripcion }) {
    const seleccionados = orden
      .map((id) => atractivos.find((a) => a.id_atractivo === id))
      .filter(Boolean)

    if (!seleccionados.length) {
      mostrarError('Selecciona al menos un destino para guardar tu ruta.')
      return false
    }

    const nombreTrim = nombre.trim()
    const descripcionFinal =
      descripcion.trim() || 'Ruta personalizada armada por el visitante.'
    const extraMin = modo === 'holgado' ? 15 : 0

    let horasVisitas = 0
    let minsTraslado = 0
    seleccionados.forEach((a, idx) => {
      horasVisitas += Number(a.tiempo_estimado_hrs || 1.5)
      if (idx < seleccionados.length - 1) {
        minsTraslado += calcularMinutosEntreAtractivos(
          a,
          seleccionados[idx + 1],
          extraMin,
        )
      }
    })

    const duracion_horas = Number((horasVisitas + minsTraslado / 60).toFixed(1))
    const precio_paquete = seleccionados.reduce(
      (acc, a) => acc + Number(a.costo_entrada || 0),
      0,
    )

    if (!usandoModoDemo && supabase) {
      const { data: rutaCreada, error } = await supabase
        .from('ruta')
        .insert([
          {
            nombre: nombreTrim,
            descripcion: descripcionFinal,
            duracion_horas,
            precio_paquete,
            nivel_dificultad: 'Personalizado',
          },
        ])
        .select()
        .single()

      if (error) {
        mostrarError('No se pudo guardar la ruta. Inténtalo nuevamente.')
        return false
      }

      const detalles = seleccionados.map((atr, idx) => ({
        id_ruta: rutaCreada.id_ruta,
        id_atractivo: atr.id_atractivo,
        orden_visita: idx + 1,
      }))

      const { error: errDet } = await supabase
        .from('detalle_ruta')
        .insert(detalles)
      if (errDet) {
        mostrarError('No se pudieron guardar las paradas de la ruta.')
        return false
      }

      await sincronizarDesdeSupabase()
    } else {
      setRutas((prev) => [
        {
          id_ruta: Date.now(),
          nombre: nombreTrim,
          descripcion: descripcionFinal,
          duracion_horas,
          precio_paquete,
          nivel_dificultad: 'Personalizado',
          detalle_ruta: seleccionados.map((s, i) => ({
            orden_visita: i + 1,
            atractivo: { nombre: s.nombre },
          })),
        },
        ...prev,
      ])
    }

    mostrarExito(`Itinerario guardado con éxito: ${duracion_horas} h de recorrido.`)
    setActiveClienteTab('explorar')
    return true
  }

  // --------------------------------------------------------------------------
  // Visitas
  // --------------------------------------------------------------------------
  async function registrarVisita({
    id_turista,
    id_atractivo,
    fecha_visita,
    comentario,
  }) {
    if (!usandoModoDemo && supabase) {
      const { error } = await supabase
        .from('visita')
        .insert([{ id_turista, id_atractivo, fecha_visita, comentario }])
      if (error) {
        mostrarError('No se pudo publicar tu reseña. Inténtalo nuevamente.')
        return
      }
      await sincronizarDesdeSupabase()
    } else {
      const t = turistas.find((x) => x.id_turista === id_turista)
      const a = atractivos.find((x) => x.id_atractivo === id_atractivo)
      setVisitas((prev) => [
        {
          id_visita: Date.now(),
          fecha_visita,
          comentario,
          turista: t,
          atractivo: a,
        },
        ...prev,
      ])
    }
    mostrarExito('Reseña publicada con éxito. ¡Gracias por compartir tu experiencia!')
  }

  // --------------------------------------------------------------------------
  // CRUD atractivos
  // --------------------------------------------------------------------------
  async function guardarAtractivo(payload, id) {
    if (!usandoModoDemo && supabase) {
      const res = id
        ? await supabase.from('atractivo').update(payload).eq('id_atractivo', id)
        : await supabase.from('atractivo').insert([payload])
      if (res.error) {
        mostrarError('No se pudo guardar el atractivo. Inténtalo nuevamente.')
        return false
      }
      await sincronizarDesdeSupabase()
    } else {
      const distObj = distritos.find(
        (d) => d.id_distrito === payload.id_distrito,
      )
      const catObj = categorias.find(
        (c) => c.id_categoria === payload.id_categoria,
      )
      if (id) {
        setAtractivos((prev) =>
          prev.map((a) =>
            String(a.id_atractivo) === String(id)
              ? { ...a, ...payload, distrito: distObj, categoria: catObj }
              : a,
          ),
        )
      } else {
        setAtractivos((prev) => [
          {
            id_atractivo: Date.now(),
            ...payload,
            distrito: distObj,
            categoria: catObj,
          },
          ...prev,
        ])
      }
    }

    mostrarExito(id ? 'Atractivo actualizado con éxito.' : 'Atractivo registrado con éxito.')
    return true
  }

  async function eliminarAtractivo(id) {
    if (!usandoModoDemo && supabase) {
      const { error } = await supabase
        .from('atractivo')
        .delete()
        .eq('id_atractivo', id)
      if (error) {
        mostrarError('No se puede eliminar porque tiene rutas o visitas asociadas.')
        return
      }
      await sincronizarDesdeSupabase()
    } else {
      setAtractivos((prev) => prev.filter((a) => a.id_atractivo !== id))
    }
    setOrden((prev) => prev.filter((x) => x !== id))
    mostrarExito('Atractivo eliminado con éxito.')
  }

  async function eliminarVisita(id) {
    if (!usandoModoDemo && supabase) {
      const { error } = await supabase
        .from('visita')
        .delete()
        .eq('id_visita', id)
      if (error) {
        mostrarError('No se pudo eliminar la visita. Inténtalo nuevamente.')
        return
      }
      await sincronizarDesdeSupabase()
    } else {
      setVisitas((prev) => prev.filter((v) => v.id_visita !== id))
    }
    mostrarExito('Visita eliminada con éxito.')
  }

  async function guardarDistrito(payload, id) {
    if (!usandoModoDemo && supabase) {
      const res = id
        ? await supabase.from('distrito').update(payload).eq('id_distrito', id)
        : await supabase.from('distrito').insert(payload)
      if (res.error) {
        mostrarError('No se pudo guardar el distrito. Revisa que el nombre no esté repetido.')
        return false
      }
      await sincronizarDesdeSupabase()
    } else if (id) {
      setDistritos((prev) =>
        prev.map((distrito) =>
          String(distrito.id_distrito) === String(id)
            ? { ...distrito, ...payload }
            : distrito,
        ),
      )
    } else {
      setDistritos((prev) => [
        { id_distrito: Date.now(), ...payload },
        ...prev,
      ])
    }
    mostrarExito(id ? 'Distrito actualizado con éxito.' : 'Distrito registrado con éxito.')
    return true
  }

  async function eliminarDistrito(id) {
    if (!usandoModoDemo && supabase) {
      const { error } = await supabase.from('distrito').delete().eq('id_distrito', id)
      if (error) {
        mostrarError('No se puede eliminar el distrito porque tiene registros relacionados.')
        return
      }
      await sincronizarDesdeSupabase()
    } else {
      const usado = atractivos.some((a) => String(a.id_distrito) === String(id)) || servicios.some((s) => String(s.id_distrito) === String(id))
      if (usado) {
        mostrarError('No se puede eliminar el distrito porque tiene registros relacionados.')
        return
      }
      setDistritos((prev) => prev.filter((distrito) => distrito.id_distrito !== id))
    }
    mostrarExito('Distrito eliminado con éxito.')
  }

  async function guardarCategoria(payload, id) {
    if (!usandoModoDemo && supabase) {
      const res = id
        ? await supabase.from('categoria').update(payload).eq('id_categoria', id)
        : await supabase.from('categoria').insert(payload)
      if (res.error) {
        mostrarError('No se pudo guardar la categoría. Revisa que el nombre no esté repetido.')
        return false
      }
      await sincronizarDesdeSupabase()
    } else if (id) {
      setCategorias((prev) =>
        prev.map((categoria) =>
          String(categoria.id_categoria) === String(id)
            ? { ...categoria, ...payload }
            : categoria,
        ),
      )
    } else {
      setCategorias((prev) => [
        { id_categoria: Date.now(), ...payload },
        ...prev,
      ])
    }
    mostrarExito(id ? 'Categoría actualizada con éxito.' : 'Categoría registrada con éxito.')
    return true
  }

  async function eliminarCategoria(id) {
    if (!usandoModoDemo && supabase) {
      const { error } = await supabase.from('categoria').delete().eq('id_categoria', id)
      if (error) {
        mostrarError('No se puede eliminar la categoría porque tiene atractivos relacionados.')
        return
      }
      await sincronizarDesdeSupabase()
    } else {
      if (atractivos.some((a) => String(a.id_categoria) === String(id))) {
        mostrarError('No se puede eliminar la categoría porque tiene atractivos relacionados.')
        return
      }
      setCategorias((prev) => prev.filter((categoria) => categoria.id_categoria !== id))
    }
    mostrarExito('Categoría eliminada con éxito.')
  }

  async function guardarServicio(payload, id) {
    if (!usandoModoDemo && supabase) {
      const res = id
        ? await supabase.from('servicio').update(payload).eq('id_servicio', id)
        : await supabase.from('servicio').insert(payload)
      if (res.error) {
        const faltaColumnaImagen = res.error.message?.includes('imagen_url')
        mostrarError(
          faltaColumnaImagen
            ? 'Para guardar fotografías, primero ejecuta el SQL de actualización de servicios.'
            : 'No se pudo guardar el servicio. Revisa los datos e inténtalo nuevamente.',
        )
        return false
      }
      await sincronizarDesdeSupabase()
    } else {
      const distrito = distritos.find(
        (item) => String(item.id_distrito) === String(payload.id_distrito),
      )
      if (id) {
        setServicios((prev) =>
          prev.map((servicio) =>
            String(servicio.id_servicio) === String(id)
              ? { ...servicio, ...payload, distrito: { nombre: distrito?.nombre } }
              : servicio,
          ),
        )
      } else {
        setServicios((prev) => [
          {
            id_servicio: Date.now(),
            ...payload,
            distrito: { nombre: distrito?.nombre },
          },
          ...prev,
        ])
      }
    }
    mostrarExito(id ? 'Servicio actualizado con éxito.' : 'Servicio registrado con éxito.')
    return true
  }

  async function eliminarServicio(id) {
    if (!usandoModoDemo && supabase) {
      const { error } = await supabase.from('servicio').delete().eq('id_servicio', id)
      if (error) {
        mostrarError('No se pudo eliminar el servicio. Inténtalo nuevamente.')
        return
      }
      await sincronizarDesdeSupabase()
    } else {
      setServicios((prev) => prev.filter((servicio) => servicio.id_servicio !== id))
    }
    mostrarExito('Servicio eliminado con éxito.')
  }

  // --------------------------------------------------------------------------
  // Derivados
  // --------------------------------------------------------------------------
  const atractivosFiltrados = useMemo(() => {
    const q = query.trim().toLowerCase()
    return atractivos.filter((a) => {
      const matchTexto =
        !q ||
        a.nombre.toLowerCase().includes(q) ||
        (a.descripcion || '').toLowerCase().includes(q)
      const matchDistrito =
        !district || String(a.id_distrito) === String(district)
      const matchCat =
        !categoriaChip ||
        (a.categoria?.nombre || '')
          .toLowerCase()
          .includes(categoriaChip.toLowerCase())
      return matchTexto && matchDistrito && matchCat
    })
  }, [atractivos, query, district, categoriaChip])

  const detalleAtractivo = atractivos.find(
    (a) => String(a.id_atractivo) === String(detalleId),
  )

  if (enRutaAdmin && rol !== 'admin') {
    return <ModalLogin standalone onClose={volverAlPortal} onLogin={login} />
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        rol={rol}
        adminUser={adminUser}
        floating={rol === 'cliente' && mostrarPortada}
        activeTab={rol === 'admin' ? activeAdminTab : mostrarPortada ? 'inicio' : activeClienteTab}
        onTabChange={handleTabChange}
        onCerrarSesion={cerrarSesionAdmin}
        turistaSesion={turistaSesion}
        onAbrirSesionTurista={() => setSesionTuristaOpen(true)}
        onCerrarSesionTurista={cerrarSesionTurista}
      />

      {notificacion && (
        <div
          role="status"
          className={`fixed bottom-5 right-5 z-[250] flex max-w-[calc(100vw-2.5rem)] items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-xl ${
            notificacion.tipo === 'error' ? 'bg-red-700' : 'bg-secondary'
          }`}
        >
          <svg viewBox="0 0 24 24" className={`h-5 w-5 shrink-0 ${notificacion.tipo === 'error' ? 'text-red-100' : 'text-teal-300'}`} fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            {notificacion.tipo === 'error' ? (
              <path strokeLinecap="round" d="M12 8v4m0 4h.01" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="m5 12 4 4L19 6" />
            )}
          </svg>
          <span>{notificacion.mensaje}</span>
          <button
            type="button"
            onClick={() => setNotificacion(null)}
            aria-label="Cerrar aviso"
            className="ml-1 text-lg leading-none text-white/80 transition hover:text-white"
          >
            ×
          </button>
        </div>
      )}

      {usandoModoDemo && (
        <div className="mx-auto w-full max-w-7xl px-5 pt-5">
          <div className="rounded-lg border border-amber-300 border-l-4 border-l-accent bg-amber-50 px-4 py-3 text-sm text-amber-800">
            ⚠️ <strong>Modo Vista Previa Local:</strong> Estás probando con datos
            simulados. Configura las credenciales de Supabase para guardar en tu
            base de datos real.
          </div>
        </div>
      )}

      {rol === 'cliente' ? (
        <>
          {mostrarPortada ? (
            <>
              <Hero
                query={query}
                onQueryChange={setQuery}
                distritos={distritos}
                district={district}
                onDistrictChange={(v) => {
                  setDistrict(v)
                  handleTabChange('explorar')
                }}
                categoriaActiva={categoriaChip}
                onCategoriaChange={(v) => {
                  setCategoriaChip(v)
                  handleTabChange('explorar')
                }}
                atractivos={atractivos}
                onSelectSuggestion={(nombre) => {
                  setQuery(nombre)
                  handleTabChange('explorar')
                }}
                onBuscar={() => handleTabChange('explorar')}
              />
              <LandingIntro onSelectTab={handleTabChange} />
            </>
          ) : (
          <main id="contenido-principal" className="mx-auto w-full max-w-7xl flex-1 px-5 py-8">
            {activeClienteTab === 'explorar' && (
              <Explorar
                lista={atractivosFiltrados}
                rutas={rutas}
                ordenSeleccionRuta={orden}
                onAbrirDetalle={setDetalleId}
                onToggleRuta={toggleDestinoEnRuta}
              />
            )}
            {activeClienteTab === 'armador' && (
              <Armador
                atractivos={atractivos}
                orden={orden}
                onToggle={toggleDestinoEnRuta}
                viajeros={viajeros}
                setViajeros={setViajeros}
                modo={modo}
                setModo={setModo}
                onGuardarRuta={guardarRuta}
              />
            )}
            {activeClienteTab === 'servicios' && (
              <Servicios servicios={servicios} />
            )}
            {activeClienteTab === 'visitas' && (
              <Visitas
                turistas={turistas}
                atractivos={atractivos}
                visitas={visitas}
                onRegistrarVisita={registrarVisita}
                turistaSesion={turistaSesion}
                onAbrirSesionTurista={() => setSesionTuristaOpen(true)}
              />
            )}
          </main>
          )}
        </>
      ) : (
        <>
          <div className="border-b-4 border-accent bg-gradient-to-r from-slate-800 to-slate-700 text-white">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-6">
              <div>
                <h2 className="text-xl font-bold">
                  ⚙️ Panel de Administración Turística — Cañete Vive 360°
                </h2>
                <p className="text-sm text-slate-300">
                  Sesión iniciada como <strong>{adminUser}</strong> • Gestión de
                  Base de Datos PostgreSQL (Supabase).
                </p>
              </div>
              <button
                type="button"
                onClick={cerrarSesionAdmin}
                className="rounded-lg bg-slate-200 px-4 py-2 text-sm font-bold text-secondary transition hover:bg-white"
              >
                Volver a Vista Turista
              </button>
            </div>
          </div>

          <main id="contenido-principal" className="mx-auto w-full max-w-7xl flex-1 px-5 py-8">
            {activeAdminTab === 'admin-dashboard' && (
              <AdminDashboard
                atractivos={atractivos}
                rutas={rutas}
                visitas={visitas}
                servicios={servicios}
              />
            )}
            {activeAdminTab === 'admin-atractivos' && (
              <AdminAtractivos
                atractivos={atractivos}
                distritos={distritos}
                categorias={categorias}
                onGuardar={guardarAtractivo}
                onEliminar={(id) =>
                  solicitarConfirmacion(
                    '¿Eliminar atractivo?',
                    'Se eliminará este atractivo. No podrás recuperarlo desde la plataforma.',
                    () => eliminarAtractivo(id),
                  )
                }
              />
            )}
            {activeAdminTab === 'admin-rutas' && <AdminRutas rutas={rutas} />}
            {activeAdminTab === 'admin-visitas' && (
              <AdminVisitas
                visitas={visitas}
                onEliminarVisita={(id) =>
                  solicitarConfirmacion(
                    '¿Eliminar visita?',
                    'Se eliminará este registro de visita de forma permanente.',
                    () => eliminarVisita(id),
                  )
                }
              />
            )}
            {activeAdminTab === 'admin-catalogos' && (
              <AdminCatalogos
                distritos={distritos}
                categorias={categorias}
                onGuardarDistrito={guardarDistrito}
                onEliminarDistrito={(id) =>
                  solicitarConfirmacion(
                    '¿Eliminar distrito?',
                    'No se podrá eliminar si tiene atractivos o servicios relacionados.',
                    () => eliminarDistrito(id),
                  )
                }
                onGuardarCategoria={guardarCategoria}
                onEliminarCategoria={(id) =>
                  solicitarConfirmacion(
                    '¿Eliminar categoría?',
                    'No se podrá eliminar si tiene atractivos relacionados.',
                    () => eliminarCategoria(id),
                  )
                }
              />
            )}
            {activeAdminTab === 'admin-servicios' && (
              <AdminServicios
                servicios={servicios}
                distritos={distritos}
                onGuardar={guardarServicio}
                onEliminar={(id) =>
                  solicitarConfirmacion(
                    '¿Eliminar servicio?',
                    'Se eliminará este servicio turístico de forma permanente.',
                    () => eliminarServicio(id),
                  )
                }
              />
            )}
          </main>
        </>
      )}

      <footer className="mt-12 border-t border-slate-200 py-10 text-center text-sm text-slate-500">
        <img
          src={logoCaneteVive}
          alt="Cañete Vive 360°"
          className="mx-auto h-12 w-auto object-contain"
        />
        <p className="mt-4">
          Sistema Turístico Relacional (React + Vite + Tailwind CSS + Supabase PostgreSQL)
        </p>
        <p className="mt-1 text-xs">
          Proyecto Académico - Fundamentos de Base de Datos | Datos y tiempos
          referenciales simulados para fines demostrativos.
        </p>
      </footer>

      {sesionTuristaOpen && (
        <ModalTurista
          onClose={() => setSesionTuristaOpen(false)}
          onSubmit={iniciarSesionTurista}
        />
      )}

      {confirmacion && (
        <ConfirmDialog
          title={confirmacion.titulo}
          message={confirmacion.mensaje}
          onCancel={() => setConfirmacion(null)}
          onConfirm={async () => {
            const accion = confirmacion.alConfirmar
            setConfirmacion(null)
            await accion()
          }}
        />
      )}

      {detalleAtractivo && (
        <ModalDetalle
          atractivo={detalleAtractivo}
          enRuta={orden.includes(detalleAtractivo.id_atractivo)}
          onClose={() => setDetalleId(null)}
          onToggleRuta={toggleDestinoEnRuta}
        />
      )}
    </div>
  )
}
