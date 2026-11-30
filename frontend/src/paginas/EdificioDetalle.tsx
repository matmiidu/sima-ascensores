import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { api } from '../api'
import ConfirmarEliminar from '../componentes/ConfirmarEliminar'
import FormularioAscensor from '../componentes/FormularioAscensor'
import FormularioEdificio from '../componentes/FormularioEdificio'
import type { Edificio, RegistroMantencion } from '../tipos'
import { fechaCorta, fechaDe, horaDe } from '../fechas'

// Qué está abierto en la ficha: un formulario o la confirmación para eliminar (H11). Solo uno a la vez.
type Abierto =
  | { que: 'modificar-edificio' | 'eliminar-edificio' | 'nuevo-ascensor' }
  | { que: 'modificar-ascensor' | 'eliminar-ascensor'; id: number }

function estadoCertificacion(vence: string | null) {
  // La fecha es la de la certificación (cada uno o dos años), no la de la mantención mensual.
  if (!vence) return { clase: 'alerta', texto: 'Certificación sin fecha' }
  const dias = Math.round((new Date(vence + 'T12:00').getTime() - Date.now()) / 86400000)
  if (dias < 0) return { clase: 'peligro', texto: `Certificación vencida ${fechaCorta(vence)}` }
  if (dias <= 60) return { clase: 'alerta', texto: `Certificación vence ${fechaCorta(vence)}` }
  return { clase: 'ok', texto: `Certificación vigente hasta ${fechaCorta(vence)}` }
}

export default function EdificioDetalle() {
  const { id } = useParams()
  const navegar = useNavigate()
  const [edificio, setEdificio] = useState<Edificio | null>(null)
  const [mantenciones, setMantenciones] = useState<RegistroMantencion[]>([])
  const [abierto, setAbierto] = useState<Abierto | null>(null)
  const [hecho, setHecho] = useState('')
  const [error, setError] = useState('')

  const cargar = useCallback(() => {
    api<Edificio>(`edificios/${id}/`).then(setEdificio).catch((e) => setError(e.message))
    api<RegistroMantencion[]>(`mantenciones/?edificio=${id}`).then(setMantenciones).catch(() => {})
  }, [id])

  useEffect(cargar, [cargar])

  function abrir(a: Abierto) {
    setHecho('')
    setAbierto(a)
  }

  function terminar(mensaje: string) {
    setAbierto(null)
    setHecho(mensaje)
    cargar()
  }

  const cerrar = () => setAbierto(null)

  if (!edificio) return <p className="tenue">{error || 'Cargando…'}</p>

  const ficha = `edificios/${edificio.id}/`

  return (
    <section>
      <Link to="/cartera" className="volver">← Cartera</Link>
      {hecho && <p className="hecho" role="status">{hecho}</p>}
      {error && <p className="error" role="alert">{error}</p>}
      <h1>{edificio.nombre}</h1>
      <p>
        {edificio.direccion}, {edificio.comuna} · <span className={`etiqueta uso-${edificio.tipo_uso}`}>{edificio.tipo_uso_display}</span>
      </p>
      <dl className="datos">
        <dt>Técnico</dt>
        <dd>{edificio.tecnico_nombre ?? 'Sin asignar'}</dd>
        <dt>Administrador</dt>
        <dd>
          {edificio.administrador_nombre || '—'}
          {edificio.administrador_telefono && <> · <a href={`tel:${edificio.administrador_telefono}`}>{edificio.administrador_telefono}</a></>}
          {edificio.administrador_correo && <> · <a href={`mailto:${edificio.administrador_correo}`}>{edificio.administrador_correo}</a></>}
        </dd>
        <dt>Certificación</dt>
        <dd>{edificio.tipo_uso === 'residencial' ? 'Cada dos años (residencial)' : 'Cada año (otros usos)'}</dd>
      </dl>

      {!abierto && (
        <div className="acciones">
          <button onClick={() => abrir({ que: 'modificar-edificio' })}>Modificar edificio</button>
          <button className="eliminar" onClick={() => abrir({ que: 'eliminar-edificio' })}>Eliminar edificio</button>
        </div>
      )}
      {abierto?.que === 'modificar-edificio' && (
        <FormularioEdificio
          edificio={edificio}
          alCancelar={cerrar}
          alGuardar={(e) => terminar(`Se guardaron los cambios de ${e.nombre}.`)}
        />
      )}
      {abierto?.que === 'eliminar-edificio' && (
        <ConfirmarEliminar
          ruta={ficha}
          alCancelar={cerrar}
          alEliminar={() => navegar('/cartera', { replace: true, state: { hecho: `Se eliminó ${edificio.nombre}.` } })}
        />
      )}

      <div className="encabezado">
        <h2>Ascensores ({edificio.ascensores.length})</h2>
        {!abierto && (
          <button className="primario" onClick={() => abrir({ que: 'nuevo-ascensor' })}>
            + Ascensor
          </button>
        )}
      </div>

      {abierto?.que === 'nuevo-ascensor' && (
        <FormularioAscensor
          edificioId={edificio.id}
          sugerido={`A${edificio.ascensores.length + 1}`}
          alCancelar={cerrar}
          alGuardar={(a) => terminar(`Se registró ${a.identificador}.`)}
        />
      )}

      <ul className="lista">
        {edificio.ascensores.map((a) => {
          const cert = estadoCertificacion(a.vencimiento_certificacion)
          // Las mantenciones vienen de la más reciente a la más antigua: la primera del ascensor es la última.
          const ultima = mantenciones.find((m) => m.ascensor === a.id)
          if (abierto?.que === 'modificar-ascensor' && abierto.id === a.id) {
            return (
              <li key={a.id}>
                <FormularioAscensor
                  edificioId={edificio.id}
                  ascensor={a}
                  alCancelar={cerrar}
                  alGuardar={(n) => terminar(`Se guardaron los cambios de ${n.identificador}.`)}
                />
              </li>
            )
          }
          if (abierto?.que === 'eliminar-ascensor' && abierto.id === a.id) {
            return (
              <li key={a.id}>
                <ConfirmarEliminar
                  ruta={`ascensores/${a.id}/`}
                  alCancelar={cerrar}
                  alEliminar={() => terminar(`Se eliminó ${a.identificador}.`)}
                />
              </li>
            )
          }
          return (
            <li key={a.id} className={`fila con-acciones ${a.activo ? '' : 'inactivo'}`}>
              <div>
                <strong>{a.identificador}</strong>
                <span className="tenue">
                  {a.tipo_display} · {a.uso_display} · {a.paradas} paradas{a.marca && ` · ${a.marca}`}
                  {a.capacidad_kg !== null && ` · ${a.capacidad_kg} kg`}
                  {a.numero_serie && ` · serie ${a.numero_serie}`}
                </span>
              </div>
              <span className="derecha">
                {ultima && !ultima.operativo && (
                  <Link to={`/mantenciones/${ultima.id}`} className="etiqueta peligro">
                    Detenido desde {fechaCorta(fechaDe(ultima.guardado_en_dispositivo))}
                  </Link>
                )}
                <span className={`etiqueta ${cert.clase}`}>{cert.texto}</span>
              </span>
              {!abierto && (
                <div className="acciones">
                  <button aria-label={`Modificar ${a.identificador}`} onClick={() => abrir({ que: 'modificar-ascensor', id: a.id })}>
                    Modificar
                  </button>
                  <button
                    className="eliminar"
                    aria-label={`Eliminar ${a.identificador}`}
                    onClick={() => abrir({ que: 'eliminar-ascensor', id: a.id })}
                  >
                    Eliminar
                  </button>
                </div>
              )}
            </li>
          )
        })}
        {edificio.ascensores.length === 0 && <li className="tenue">Este edificio todavía no tiene ascensores.</li>}
      </ul>

      {mantenciones.length > 0 && (
        <>
          <h2 className="separado">Mantenciones registradas ({mantenciones.length})</h2>
          <ul className="lista">
            {mantenciones.map((m) => (
              <li key={m.id}>
                <Link to={`/mantenciones/${m.id}`} className="fila">
                  <div>
                    <strong>
                      {m.ascensor_identificador} · {m.codigo}
                    </strong>
                    <span className="tenue">
                      {fechaCorta(fechaDe(m.guardado_en_dispositivo))} a las {horaDe(m.guardado_en_dispositivo)}, {m.tecnico_nombre}
                    </span>
                  </div>
                  <span className={`etiqueta ${m.operativo ? 'ok' : 'peligro'}`}>{m.operativo ? 'Operativo' : 'Detenido'}</span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
