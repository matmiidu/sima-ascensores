import { useEffect, useState, type FormEvent } from 'react'
import { api, enviar } from '../api'
import { TIPOS_USO, type Edificio, type Tecnico } from '../tipos'

interface Props {
  /** El edificio que se modifica (H11). Sin él, el formulario registra uno nuevo (H01). */
  edificio?: Edificio
  alGuardar: (edificio: Edificio) => void
  alCancelar: () => void
}

export default function FormularioEdificio({ edificio, alGuardar, alCancelar }: Props) {
  const [tecnicos, setTecnicos] = useState<Tecnico[]>([])
  const [error, setError] = useState('')
  const [guardando, setGuardando] = useState(false)
  const [datos, setDatos] = useState({
    nombre: edificio?.nombre ?? '',
    direccion: edificio?.direccion ?? '',
    comuna: edificio?.comuna ?? '',
    tipo_uso: edificio?.tipo_uso ?? '',
    administrador_nombre: edificio?.administrador_nombre ?? '',
    administrador_correo: edificio?.administrador_correo ?? '',
    administrador_telefono: edificio?.administrador_telefono ?? '',
    tecnico_asignado: edificio?.tecnico_asignado?.toString() ?? '',
  })

  useEffect(() => {
    api<Tecnico[]>('tecnicos/').then(setTecnicos).catch((e) => setError((e as Error).message))
  }, [])

  async function guardar(e: FormEvent) {
    e.preventDefault()
    setError('')
    setGuardando(true)
    const cuerpo = { ...datos, tecnico_asignado: datos.tecnico_asignado ? Number(datos.tecnico_asignado) : null }
    try {
      alGuardar(
        edificio
          ? await enviar<Edificio>(`edificios/${edificio.id}/`, cuerpo, 'PATCH')
          : await enviar<Edificio>('edificios/', cuerpo),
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
  const cambiaTecnico = edificio && datos.tecnico_asignado !== (edificio.tecnico_asignado?.toString() ?? '')

  return (
    <form className="tarjeta" onSubmit={guardar}>
      <h2>{edificio ? `Modificar ${edificio.nombre}` : 'Nuevo edificio'}</h2>
      <label>
        Nombre
        <input {...campo('nombre')} required />
      </label>
      <label>
        Dirección
        <input {...campo('direccion')} required placeholder="Calle y número" />
      </label>
      <label>
        Comuna
        <input {...campo('comuna')} required />
      </label>
      <label>
        Tipo de uso
        <select {...campo('tipo_uso')} required>
          <option value="">Elegir…</option>
          {Object.entries(TIPOS_USO).map(([v, t]) => (
            <option key={v} value={v}>{t}</option>
          ))}
        </select>
      </label>
      <label>
        Técnico asignado
        <select {...campo('tecnico_asignado')}>
          <option value="">Sin asignar</option>
          {tecnicos.map((t) => (
            <option key={t.id} value={t.id}>{t.nombre}</option>
          ))}
        </select>
      </label>
      {cambiaTecnico && (
        <p className="aviso">
          Las visitas ya programadas no cambian de técnico. El cambio vale para las que se programen desde ahora.
        </p>
      )}
      <label>
        Administrador
        <input {...campo('administrador_nombre')} />
      </label>
      <label>
        Correo del administrador
        <input type="email" {...campo('administrador_correo')} />
      </label>
      <label>
        Teléfono del administrador
        <input type="tel" {...campo('administrador_telefono')} />
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="acciones">
        <button type="button" onClick={alCancelar}>Cancelar</button>
        <button className="primario" disabled={guardando}>{edificio ? 'Guardar cambios' : 'Guardar'}</button>
      </div>
    </form>
  )
}
