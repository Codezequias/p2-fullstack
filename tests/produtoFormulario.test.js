import test from 'node:test'
import assert from 'node:assert/strict'
import { FORMULARIO_VAZIO, paraDto, validar, paraFormulario } from '../src/features/catalogo/utils/produtoFormulario.js'

test('campos obrigatórios vazios', () => {
  assert.deepEqual(Object.keys(validar(FORMULARIO_VAZIO)), ['nome', 'preco', 'estoque', 'categoriaId'])
})

test('converte texto em números e campos opcionais em null', () => {
  const form = { nome: ' Hub USB ', descricao: ' ', preco: '90.50', precoPromocional: '', estoque: '0', categoriaId: '1' }
  assert.deepEqual(paraDto(form), { nome: 'Hub USB', descricao: null, preco: 90.5, precoPromocional: null, estoque: 0, categoriaId: 1 })
  assert.deepEqual(validar(form), {})
})

test('regras de negócio ficam para a API', () => {
  assert.deepEqual(validar({ nome: 'X', descricao: '', preco: '-5', precoPromocional: '', estoque: '3', categoriaId: '1' }), {})
})

test('preenche o formulário de edição com os dados da API', () => {
  const produto = { nome: 'Hub USB', descricao: null, preco: 90.5, precoPromocional: 70, estoque: 0, categoria: { id: 1 } }
  assert.deepEqual(paraFormulario(produto), { nome: 'Hub USB', descricao: '', preco: '90.5', precoPromocional: '70', estoque: '0', categoriaId: '1' })
})
