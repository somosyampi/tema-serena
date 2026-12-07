import assert from 'node:assert/strict'
import { test } from 'node:test'
import { chapters, paragraphs } from './story.ts'

test('divide nos parágrafos de primeiro nível', () => {
  assert.deepEqual(paragraphs('<p>Um</p><p>Dois</p> <p>Três</p>'), ['<p>Um</p>', '<p>Dois</p>', ' <p>Três</p>'])
})

test('lista e tabela com parágrafos dentro ficam inteiras', () => {
  const list = '<ul><li><p>Item um</p></li><li><p>Item dois</p></li></ul>'
  const table = '<table><tbody><tr><td><p>Material</p></td><td><p>Couro</p></td></tr></tbody></table>'
  const html = `<p>Abertura</p>${list}<p>Meio</p>${table}`
  assert.deepEqual(paragraphs(html), ['<p>Abertura</p>', `${list}<p>Meio</p>`, table])
  assert.deepEqual(chapters(html, 2), ['<p>Abertura</p>', `${list}<p>Meio</p>${table}`])
})

test('sem parágrafo de primeiro nível, a descrição fica num bloco só', () => {
  const html = '<ul><li><p>Item</p></li></ul><div>Texto solto<br>com quebra</div>'
  assert.deepEqual(paragraphs(html), [html])
  assert.deepEqual(chapters(html, 3), [html])
})

test('um bloco por foto, no máximo', () => {
  assert.deepEqual(chapters('<p>A</p><p>B</p><p>C</p>', 2), ['<p>A</p>', '<p>B</p><p>C</p>'])
  assert.deepEqual(chapters('<p>A</p><p>B</p>', 5), ['<p>A</p>', '<p>B</p>'])
})
