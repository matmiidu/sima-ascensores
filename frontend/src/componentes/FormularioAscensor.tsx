import { useState, type FormEvent } from 'react'
import { enviar } from '../api'
import { TIPOS_ASCENSOR, USOS_ASCENSOR, type Ascensor } from '../tipos'

interface Props {
  edificioId: number
  /** El ascensor que se modifica (H11). Sin él, el formulario registra uno nuevo (H01). */
  ascensor?: Ascensor
  /** Identificador propuesto para un ascensor nuevo. */
  sugerido?: string
  alGuardar: (ascensor: Ascensor) => void
  alCancelar: () => void
}

export default function FormularioAscensor({ edificioId, ascensor, sugerido = '', alGuardar, alCancelar }: Props) {
  const [error, setError] = useState('')
  const [guardando, setGuardando] = useState(false)
  const [datos, setDatos] = useState({
    identificador: ascensor?.identificador ?? sugerido,
    tipo: ascensor?.tipo ?? 'electrico',
    uso: ascensor?.uso ?? 'pasajeros',
    marca: ascensor?.marca ?? '',
    numero_serie: ascensor?.numero_serie ?? '',
    paradas: ascensor?.paradas.toString() ?? '2',
    capacidad_kg: ascensor?.capacidad_kg?.toString() ?? '',
    vencimiento_certificacion: ascensor?.vencimiento_certificacion ?? '',
  })

  async function guardar(e: FormEvent) {
    e.preventDefault()
    setError('')
    setGuardando(true)
    const cuerpo = {
      ...datos,
      edificio: edificioId,
      paradas: Number(datos.paradas),
      capacidad_kg: datos.capacidad_kg ? Number(datos.capacidad_kg) : null,
      vencimiento_certificacion: datos.vencimiento_certificacion || null,
    }
    try {
      alGuardar(
        ascensor
          ? await enviar<Ascensor>(`ascensores/${ascensor.id}/`, cuerpo, 'PATCH')
          : await enviar<Ascensor>('ascensores/', cuerpo),
      )
    } catch (e) {
      // No se cierra el formulario: lo escrito se conserva para corregirlo.
      setError((e as Error).message)
      setGuardando(false)
    }
  }

  const campo = (k: keyof typeof datos) => ({
    value: datos[k],
    onChange: (e: { target: { value: string } }) => setDatos((d) => ({ ...d, [k]: e.target.value })),
  })

  return (
    <form className="tarjeta" onSubmit={guardar}>
      <h2>{ascensor ? `Modificar ${ascensor.identificador}` : 'Nuevo ascensor'}</h2>
      <label>
        Identificador en el edificio
        <input {...campo('identificador')} required />
      </label>
      <label>
        Tipo
        <select {...campo('tipo')}>
          {Object.entries(TIPOS_ASCENSOR).map(([v, t]) => <option key={v} value={v}>{t}</option>)}
        </select>
      </label>
      <label>
        Uso
        <select {...campo('uso')}>
          {Object.entries(USOS_ASCENSOR).map(([v, t]) => <option key={v} value={v}>{t}</option>)}
        </select>
      </label>
      <label>
        Marca
        <input {...campo('marca')} />
      </label>
      <label>
        Número de serie
        <input {...campo('numero_serie')} />
      </label>
      <div className="dos">
        <label>
          Paradas
          <input type="number" min={2} {...campo('paradas')} required />
        </label>
        <label>
          Capacidad (kg)
          <input type="number" min={0} {...campo('capacidad_kg')} />
        </label>
      </div>
      <label>
        Vencimiento de la certificación
        <input type="date" {...campo('vencimiento_certificacion')} />
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="acciones">
        <button type="button" onClick={alCancelar}>Cancelar</button>
        <button className="primario" disabled={guardando}>{ascensor ? 'Guardar cambios' : 'Guardar'}</button>
      </div>
    </form>
  )
}
