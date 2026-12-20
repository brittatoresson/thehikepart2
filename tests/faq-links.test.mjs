import { test } from 'node:test'
import assert from 'node:assert/strict'
import { internalPath, parseFaqAnswer } from '../src/lib/faqLinks.js'

test('"här" before an own-site URL becomes the link text and opens in the app', () => {
  const text = 'Vi önskar svar senast 2027-02-01, skicka ditt svar här https://the-wedding.se/?osa=1'
  assert.deepEqual(parseFaqAnswer(text, 'localhost:5173'), [
    { type: 'text', text: 'Vi önskar svar senast 2027-02-01, skicka ditt svar ' },
    { type: 'link', href: 'https://the-wedding.se/?osa=1', label: 'här', path: '/?osa=1' },
  ])
})

test('"Här" keeps its case and trailing punctuation stays outside the link', () => {
  assert.deepEqual(parseFaqAnswer('Här https://example.com/info.', 'the-wedding.se'), [
    { type: 'link', href: 'https://example.com/info', label: 'Här', path: null },
    { type: 'text', text: '.' },
  ])
})

test('bare URLs are still shown as links with the address as text', () => {
  assert.deepEqual(parseFaqAnswer('Se https://example.com/a, tack', 'the-wedding.se'), [
    { type: 'text', text: 'Se ' },
    { type: 'link', href: 'https://example.com/a', label: 'https://example.com/a', path: null },
    { type: 'text', text: ', tack' },
  ])
})

test('"här" inside another word is not used as link text', () => {
  assert.deepEqual(parseFaqAnswer('därhär https://example.com', 'x'), [
    { type: 'text', text: 'därhär ' },
    { type: 'link', href: 'https://example.com', label: 'https://example.com', path: null },
  ])
})

test('text without URLs is unchanged', () => {
  assert.deepEqual(parseFaqAnswer('Mörk kostym', 'x'), [{ type: 'text', text: 'Mörk kostym' }])
})

test('own hosts and the current host are internal; other hosts are not', () => {
  assert.equal(internalPath('https://www.the-wedding.se/music#top', 'x'), '/music#top')
  assert.equal(internalPath('http://localhost:5173/?osa=1', 'localhost:5173'), '/?osa=1')
  assert.equal(internalPath('https://the-wedding.se.evil.com/', 'x'), null)
  assert.equal(internalPath('https://example.com/', 'x'), null)
})
