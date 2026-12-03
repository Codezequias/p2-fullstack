import { useEffect, useState } from 'react'
import { listarCategorias } from '../services/categoriasService'

export function useCategorias() {
  const [categorias, setCategorias] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)
  useEffect(() => {
    const controller = new AbortController()
    listarCategorias(controller.signal)
      .then(dados => { if (!controller.signal.aborted) setCategorias(dados) })
      .catch(e => { if (e.name !== 'AbortError' && !controller.signal.aborted) setErro(e.message) })
      .finally(() => { if (!controller.signal.aborted) setCarregando(false) })
    return () => controller.abort()
  }, [])
  return { categorias, carregando, erro }
}
