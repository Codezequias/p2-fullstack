import { useEffect, useState } from 'react'
import { listarProdutos } from '../services/produtosService'

export function useProdutos(categoriaId) {
  const [resultado, setResultado] = useState({ filtro: null, produtos: [], erro: null })

  useEffect(() => {
    const controller = new AbortController()
    listarProdutos(categoriaId, controller.signal)
      .then(dados => {
        if (!controller.signal.aborted) setResultado({ filtro: categoriaId, produtos: dados, erro: null })
      })
      .catch(e => {
        if (e.name === 'AbortError' || controller.signal.aborted) return
        setResultado({ filtro: categoriaId, produtos: [], erro: e.message })
      })
    return () => controller.abort()
  }, [categoriaId])

  const carregando = resultado.filtro !== categoriaId
  function removerDaLista(id) {
    setResultado(anterior => ({ ...anterior, produtos: anterior.produtos.filter(p => p.id !== id) }))
  }
  return { produtos: resultado.produtos, erro: carregando ? null : resultado.erro, carregando, removerDaLista }
}
