import { useCallback, useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { api } from '../api'
import FormularioEdificio from '../componentes/FormularioEdificio'
import { TIPOS_USO, type Edificio } from '../tipos'

export default function Cartera() {
  const [edificios, setEdificios] = useState<Edificio[] | null>(null)
  const [q, setQ] = useState('')
  const [tipo, setTipo] = useState('')
  const [registrando, setRegistrando] = useState(false)
  // Al eliminar un edificio se vuelve aquí con el aviso de lo que se hizo.
  const [hecho, setHecho] = useState<string>(useLocation().state?.hecho ?? '')
  const [error, setError] = useState('')

  const cargar = useCallback(async () => {
    const params = new URLSearchParams()
    if (q) params.set('q', q)
    if (tipo) params.set('tipo_uso', tipo)
    try {
      setEdificios(await api<Edificio[]>(`edificios/?${params}`))
    } catch (e) {
      setError((e as Error).message)
    }
  }, [q, tipo])

  useEffect(() => {
    const t = setTimeout(cargar, 250)
    return () => clearTimeout(t)
  }, [cargar])

  const total = edificios?.reduce((s, e) => s + e.total_ascensores, 0) ?? 0
  return (
    <section>
      <div className="encabezado">
        <h1>Cartera</h1>
        {!registrando && (
          <span className="acciones">
            <Link className="boton" to="/cartera/importar">Importar planilla</Link>
            <button className="primario" onClick={() => { setHecho(''); setRegistrando(true) }}>
              + Edificio
            </button>
          </span>
        )}
      </div>

      {hecho && <p className="hecho" role="status">{hecho}</p>}

      {registrando && (
        <FormularioEdificio
          alCancelar={() => setRegistrando(false)}
          alGuardar={(e) => {
            setRegistrando(false)
            setHecho(`Se registró ${e.nombre}.`)
            cargar()
          }}
        />
      )}

      <div className="filtros">
        <input type="search" placeholder="Buscar por nombre, dirección o comuna" value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={tipo} onChange={(e) => setTipo(e.target.value)} aria-label="Tipo de uso">
          <option value="">Todos los usos</option>
          {Object.entries(TIPOS_USO).map(([v, t]) => (
            <option key={v} value={v}>{t}</option>
          ))}
        </select>
      </div>

      {error && <p className="error">{error}</p>}
      {edificios === null ? (
        <p className="tenue">Cargando…</p>
      ) : (
        <>
          <p className="tenue">
            {edificios.length} edificios · {total} ascensores
          </p>
          <ul className="lista">
            {edificios.map((e) => (
              <li key={e.id}>
                <Link to={`/cartera/${e.id}`} className="fila">
                  <div>
                    <strong>{e.nombre}</strong>
                    <span className="tenue">
                      {e.direccion}, {e.comuna}
                    </span>
                  </div>
                  <div className="derecha">
                    <span className={`etiqueta uso-${e.tipo_uso}`}>{e.tipo_uso_display}</span>
                    <span className="tenue">{e.total_ascensores} asc.</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
