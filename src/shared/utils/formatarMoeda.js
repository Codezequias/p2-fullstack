const formatador = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
export const brl = valor => formatador.format(valor)
