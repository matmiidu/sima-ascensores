import { useEffect, useState } from 'react'
import { api } from '../api'

// Lo que responde GET .../eliminacion/: qué se borraría, o por qué no se puede.
interface Revision {
  nombre: string
  se_puede: boolean
  motivo: string
  ascensores: number
  visitas_programadas: number
}

interface Props {
  /** Ruta de la API de lo que se elimina, por ejemplo "ascensores/3/". */
  ruta: string
  alEliminar: () => void
  alCancelar: () => void
}

const cantidad = (n: number, singular: string, plural: string) => `${n} ${n === 1 ? singular : plural}`

/** Muestra qué se borraría y pide confirmarlo (H11). El servidor revisa otra vez al eliminar. */
export default function ConfirmarEliminar({ ruta, alEliminar, alCancelar }: Props) {
  const [revision, setRevision] = useState<Revision | null>(null)
  const [error, setError] = useState('')
  const [eliminando, setEliminando] = useState(false)

  useEffect(() => {
    api<Revision>(`${ruta}eliminacion/`).then(setRevision).catch((e) => setError((e as Error).message))
  }, [ruta])

  async function eliminar() {
    setError('')
    setEliminando(true)
    try {
      await api(ruta, { method: 'DELETE' })
      alEliminar()
    } catch (e) {
      setError((e as Error).message)
      setEliminando(false)
    }
  }

  const tambien = revision
    ? [
        revision.ascensores > 0 && cantidad(revision.ascensores, 'ascensor', 'ascensores'),
        revision.visitas_programadas > 0 &&
          cantidad(revision.visitas_programadas, 'visita programada', 'visitas programadas'),
      ].filter(Boolean)
    : []

  return (
    <div className="tarjeta detenido" role="alertdialog" aria-label="Eliminar">
      {!revision && !error && <p className="tenue">Revisando…</p>}
      {revision && !revision.se_puede && <p className="error">{revision.motivo}</p>}
      {revision?.se_puede && (
        <>
          <h2>¿Eliminar {revision.nombre}?</h2>
          {tambien.length > 0 && <p>También se borrará lo siguiente: {tambien.join(' y ')}.</p>}
          <p>Esta acción no se puede deshacer.</p>
        </>
      )}
      {error && <p className="error" role="alert">{error}</p>}
      <div className="acciones">
        <button type="button" onClick={alCancelar}>{revision?.se_puede ? 'Cancelar' : 'Cerrar'}</button>
        {revision?.se_puede && (
          <button type="button" className="eliminar" onClick={eliminar} disabled={eliminando}>
            Sí, eliminar
          </button>
        )}
      </div>
    </div>
  )
}
