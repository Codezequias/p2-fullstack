import test from 'node:test'
import assert from 'node:assert/strict'
import { request, ApiError } from '../src/shared/api/http.js'

test('cliente HTTP interpreta respostas e erros', async t => {
  const original = globalThis.fetch
  try {
    await t.test('POST envia JSON', async () => {
      globalThis.fetch = async (url, options) => {
        assert.equal(url, '/api/produtos')
        assert.equal(options.method, 'POST')
        assert.equal(options.headers['Content-Type'], 'application/json')
        assert.equal(options.body, '{"nome":"Hub USB"}')
        return Response.json({ id: 1 }, { status: 201 })
      }
      assert.deepEqual(await request('/produtos', { method: 'POST', body: { nome: 'Hub USB' } }), { id: 1 })
    })
    await t.test('DELETE 204 não lê JSON', async () => {
      globalThis.fetch = async () => new Response(null, { status: 204 })
      assert.equal(await request('/produtos/1', { method: 'DELETE' }), null)
    })
    await t.test('400 preserva fields', async () => {
      globalThis.fetch = async () => Response.json({ error: 'Há campos inválidos.', fields: { preco: 'Preço inválido.' } }, { status: 400 })
      await assert.rejects(request('/produtos'), e => e instanceof ApiError && e.status === 400 && e.campos.preco === 'Preço inválido.')
    })
    await t.test('422 preserva mensagem geral', async () => {
      globalThis.fetch = async () => Response.json({ error: 'Promoção inválida.' }, { status: 422 })
      await assert.rejects(request('/produtos'), e => e.status === 422 && e.message === 'Promoção inválida.')
    })
    await t.test('API fora do ar', async () => {
      globalThis.fetch = async () => new Response(null, { status: 500 })
      await assert.rejects(request('/produtos'), e => e.status === 500 && e.message.includes('8080'))
    })
    await t.test('cancelamento não vira erro de conexão', async () => {
      globalThis.fetch = async () => { throw new DOMException('Aborted', 'AbortError') }
      await assert.rejects(request('/produtos'), { name: 'AbortError' })
    })
  } finally {
    globalThis.fetch = original
  }
})
