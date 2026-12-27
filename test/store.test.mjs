import test from 'node:test'
import assert from 'node:assert/strict'

const stored = new Map()
globalThis.localStorage = {
  getItem(key) { return stored.has(key) ? stored.get(key) : null },
  setItem(key, value) { stored.set(key, String(value)) },
  removeItem(key) { stored.delete(key) },
}
Object.defineProperty(globalThis, 'navigator', {
  value: { language: 'zh-CN', clipboard: { writeText: async () => {} } },
  configurable: true,
})
Object.defineProperty(globalThis, 'window', {
  value: { confirm: () => true },
  configurable: true,
})

const store = await import('../src/store.js')

test('editor settings persist immediately and reset cleanly', () => {
  assert.equal(store.normalizeFontFamily('"Microsoft YaHei UI", "Segoe UI", sans-serif'), 'Microsoft YaHei UI')
  assert.equal(store.normalizeFontFamily('"Consolas"'), 'Consolas')
  store.persistSettings({ fontSize: 22, theme: 'dark', fontFamily: '"Consolas", monospace' })
  assert.equal(store.getState().settings.fontSize, 22)
  assert.equal(store.getState().settings.theme, 'dark')
  assert.equal(store.getState().settings.fontFamily, 'Consolas')
  const saved = JSON.parse(stored.get('dsh.ai-notepad.settings.v1'))
  assert.equal(saved.fontSize, 22)
  assert.equal(saved.theme, 'dark')
  assert.equal(saved.fontFamily, 'Consolas')
  store.resetSettings()
  assert.equal(store.getState().settings.fontSize, 15)
  assert.equal(store.getState().settings.theme, 'system')
  assert.equal(store.getState().settings.fontFamily, 'Microsoft YaHei UI')
})

test('selection AI applies immediately and can be reviewed or reverted', async () => {
  const originalFetch = globalThis.fetch
  globalThis.fetch = async (url, init) => {
    assert.match(String(url), /\/api\/ai-notepad\/ai$/)
    return new Response(JSON.stringify({ ok: true, text: 'REWRITTEN', provider: 'test', model: 'test' }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    })
  }
  try {
    store.newFile()
    let doc = store.activeDoc()
    store.updateDocContent(doc.id, 'Hello world', null, { from: 0, to: 5, text: 'Hello', coords: null }, { line: 1, column: 6 })
    store.setAIInstruction('make it different')
    await store.runAI('polish')
    doc = store.activeDoc()
    assert.equal(store.getState().review.before, 'Hello')
    assert.equal(store.getState().review.after, 'REWRITTEN')
    assert.equal(store.getState().review.autoApplied, true)
    assert.equal(store.getState().reviewOpen, false)
    assert.equal(store.getState().ai.instruction, '')
    assert.equal(doc.content, 'REWRITTEN world')
    assert.equal(doc.dirty, true)
    store.revertLastChange()
    doc = store.activeDoc()
    assert.equal(doc.content, 'Hello world')
    assert.equal(store.getState().review, null)
  } finally {
    globalThis.fetch = originalFetch
  }
})

test('preview selections map back to source offsets', () => {
  store.newFile()
  const doc = store.activeDoc()
  store.updateDocContent(doc.id, 'before Hello after', null, null, { line: 1, column: 1 })
  store.setPreviewSelection('Hello')
  assert.equal(store.activeDoc().selection.from, 7)
  assert.equal(store.activeDoc().selection.to, 12)
  assert.equal(store.activeDoc().selection.source, 'preview')
  store.setPreviewSelection('not in source')
  assert.equal(store.activeDoc().selection.from, -1)
  assert.equal(store.activeDoc().selection.unmapped, true)
})

test('opening HTML and Markdown starts in preview mode', async () => {
  const originalFetch = globalThis.fetch
  globalThis.fetch = async (url, init) => {
    const body = JSON.parse(init.body)
    assert.equal(body.path, 'C:\\demo\\sample.html')
    return new Response(JSON.stringify({
      ok: true,
      path: body.path,
      name: 'sample.html',
      content: '<h1>Hello</h1>',
      encoding: 'utf-8',
      bom: false,
      eol: '\n',
      hash: 'hash',
      size: 14,
      large: false,
      mtimeMs: 1,
      readOnly: false,
    }), { status: 200, headers: { 'content-type': 'application/json' } })
  }
  try {
    const doc = await store.openPath('C:\\demo\\sample.html')
    assert.ok(doc)
    assert.equal(doc.preview, true)
    assert.equal(store.previewKind({ name: 'sample.md' }), 'markdown')
    assert.equal(store.previewKind({ name: 'sample.html' }), 'html')
  } finally {
    globalThis.fetch = originalFetch
  }
})

test('preview selection mapping crosses inline HTML and Markdown formatting', () => {
  const html = '<p>Hello <b>world</b></p>'
  const htmlRange = store.findPreviewRange(html, 'Hello world', 'html')
  assert.ok(htmlRange)
  assert.equal(html.slice(htmlRange.from, htmlRange.to), 'Hello <b>world</b>')
  const entity = store.findPreviewRange('<p>Tom &amp; Jerry</p>', 'Tom & Jerry', 'html')
  assert.ok(entity)
  assert.equal('<p>Tom &amp; Jerry</p>'.slice(entity.from, entity.to), 'Tom &amp; Jerry')

  const markdown = '# Heading\n\nHello **world** and [link](https://example.com)'
  const mdRange = store.findPreviewRange(markdown, 'Hello world and link', 'markdown')
  assert.ok(mdRange)
  assert.equal(markdown.slice(mdRange.from, mdRange.to), 'Hello **world** and [link](https://example.com)')

  const largeHtml = '<p>' + 'x '.repeat(600_000) + 'Hello <b>world</b></p>'
  const largeRange = store.findPreviewRange(largeHtml, 'Hello world', 'html')
  assert.ok(largeRange)
  assert.equal(largeHtml.slice(largeRange.from, largeRange.to), 'Hello <b>world</b>')

  const table = '| Name | Value |\n| --- | --- |\n| A | B |'
  assert.ok(store.findPreviewRange(table, 'Name Value', 'markdown'))
  const ordered = '1. one\n2. two'
  assert.ok(store.findPreviewRange(ordered, 'one two', 'markdown'))
  const image = 'before ![alt](x.png) after'
  assert.ok(store.findPreviewRange(image, 'before after', 'markdown'))
})

test('full-document summary is appended instead of replacing the document', async () => {
  const originalFetch = globalThis.fetch
  globalThis.fetch = async () => new Response(JSON.stringify({
    ok: true,
    text: 'Short summary',
    provider: 'test',
    model: 'test',
  }), { status: 200, headers: { 'content-type': 'application/json' } })
  try {
    store.newFile()
    const doc = store.activeDoc()
    store.updateDocContent(doc.id, 'Original body that must stay.', null, null, { line: 1, column: 1 })
    await store.runAI('summarize', { scope: 'append' })
    const content = store.activeDoc().content
    assert.match(content, /Original body that must stay\./)
    assert.match(content, /Short summary/)
    assert.ok(content.endsWith('Short summary'))
    assert.equal(store.getState().review?.scope, 'append')
  } finally {
    globalThis.fetch = originalFetch
  }
})

test('document search supports exact and fuzzy matching', () => {
  const content = '# AI Notepad\n\n人工智能搜索与 Markdown 预览。\n\nHello **world**'
  const exact = store.searchDocument(content, 'Markdown', 'markdown')
  assert.ok(exact.length > 0)
  const fuzzy = store.searchDocument(content, '人工只能', 'markdown')
  assert.ok(fuzzy.length > 0)
  assert.equal(store.searchDocument(content, '人工只能', 'markdown', 60, 'exact').length, 0)
  const formatted = store.searchDocument(content, 'Hello world', 'markdown')
  assert.ok(formatted.length > 0)
  assert.equal(store.searchDocument(content, '', 'markdown').length, 0)
  assert.equal(store.searchDocument('苹果香蕉', '苹果手机', 'markdown').length, 0)
})

test('typing a custom instruction cannot combine with a preset action', async () => {
  const originalFetch = globalThis.fetch
  let requestBody = null
  globalThis.fetch = async (url, init) => {
    requestBody = JSON.parse(init.body)
    return new Response(JSON.stringify({ ok: true, text: 'Formal hello', provider: 'test', model: 'test' }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    })
  }
  try {
    store.newFile()
    let doc = store.activeDoc()
    store.updateDocContent(doc.id, 'Hello world', null, { from: 0, to: 5, text: 'Hello', coords: null }, { line: 1, column: 1 })
    store.setAIAction('polish')
    store.setAIInstruction('make it formal')
    assert.equal(store.getState().ai.action, 'custom')
    await store.runAI('polish')
    assert.equal(requestBody.action, 'custom')
    assert.equal(requestBody.instruction, 'make it formal')
    assert.equal(store.getState().ai.instruction, '')
    store.clearReview()
    store.setAIAction('concise')
    assert.equal(store.getState().ai.instruction, '')
    doc = store.activeDoc()
    store.updateDocContent(doc.id, 'Hello world', null, { from: 0, to: 5, text: 'Hello', coords: null }, { line: 1, column: 1 })
    await store.runAI('concise')
    assert.equal(requestBody.action, 'concise')
    assert.equal(requestBody.instruction, '')
  } finally {
    store.clearReview()
    globalThis.fetch = originalFetch
  }
})

test('a heading replacement does not gain a second hash marker', async () => {
  const originalFetch = globalThis.fetch
  globalThis.fetch = async () => new Response(JSON.stringify({
    ok: true,
    text: '# New Heading',
    provider: 'test',
    model: 'test',
  }), { status: 200, headers: { 'content-type': 'application/json' } })
  try {
    store.newFile()
    const doc = store.activeDoc()
    store.updateDocContent(doc.id, '# Old Heading', null, { from: 2, to: 13, text: 'Old Heading', coords: null }, { line: 1, column: 1 })
    await store.runAI('polish')
    assert.equal(store.activeDoc().content, '# New Heading')
    assert.equal(store.getState().review.after, 'New Heading')
    store.revertLastChange()
    assert.equal(store.activeDoc().content, '# Old Heading')
  } finally {
    globalThis.fetch = originalFetch
  }
})

test('history can revert one change without discarding later non-overlapping changes', async () => {
  const originalFetch = globalThis.fetch
  let step = 0
  globalThis.fetch = async () => {
    step += 1
    return new Response(JSON.stringify({ ok: true, text: step === 1 ? 'ALPHA' : 'GAMMA', provider: 'test', model: 'test' }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    })
  }
  try {
    store.getState().history = []
    store.newFile()
    let doc = store.activeDoc()
    store.updateDocContent(doc.id, 'alpha beta gamma', null, { from: 0, to: 5, text: 'alpha', coords: null }, { line: 1, column: 1 })
    await store.runAI('polish', { scope: 'selection' })
    doc = store.activeDoc()
    assert.equal(doc.content, 'ALPHA beta gamma')
    store.updateDocContent(doc.id, doc.content, null, { from: 11, to: 16, text: 'gamma', coords: null }, { line: 1, column: 1 })
    await store.runAI('polish', { scope: 'selection' })
    doc = store.activeDoc()
    assert.equal(doc.content, 'ALPHA beta GAMMA')
    assert.equal(store.getState().history.length, 2)
    const first = store.getState().history[0]
    store.revertHistory(first.id)
    assert.equal(store.activeDoc().content, 'alpha beta GAMMA')
    assert.equal(store.getState().history.length, 2)
    assert.equal(store.getState().history[0].reverted, true)
    assert.equal(store.getState().history[1].reverted, undefined)
  } finally {
    globalThis.fetch = originalFetch
  }
})

test('a stale selection is never replaced', async () => {
  store.newFile()
  const doc = store.activeDoc()
  store.updateDocContent(doc.id, 'Hello world', null, { from: 0, to: 5, text: 'Hello', coords: null }, { line: 1, column: 6 })
  store.setReview({
    kind: 'single',
    docId: doc.id,
    from: 0,
    to: 5,
    before: 'Hello',
    after: 'REWRITTEN',
    baseContent: 'Hello world',
    scope: 'selection',
  })
  store.updateDocContent(doc.id, 'Hello brave world', null, null, { line: 1, column: 1 })
  store.acceptReview()
  assert.equal(store.activeDoc().content, 'Hello brave world')
})

test('new documents default to Markdown and extension presets normalize', () => {
  store.newFile()
  assert.match(store.activeDoc().name, /\.md$/)
  assert.deepEqual(store.parseExtensions(' .md, txt；JSON\nMARKDOWN '), ['md', 'txt', 'json', 'markdown'])
})

test('accent color has a default and persists through settings', () => {
  assert.equal(store.DEFAULT_SETTINGS.accent, '#e8a33d')
  store.persistSettings({ accent: '#2fb3a6' })
  assert.equal(store.getState().settings.accent, '#2fb3a6')
})

test('restoreSession reopens the last file at its remembered position', async () => {
  const originalFetch = globalThis.fetch
  const sessionKey = 'dsh.ai-notepad.session.v1'
  const positionsKey = 'dsh.ai-notepad.positions.v1'
  const filePath = 'C:\\temp\\session-test.md'
  stored.set(sessionKey, JSON.stringify({
    docs: [{ path: filePath, preview: false, cursor: { line: 4, column: 3 }, scrollTop: 120 }],
    activePath: filePath,
    at: Date.now(),
  }))
  globalThis.fetch = async url => {
    if (String(url).endsWith('/read')) {
      return new Response(JSON.stringify({
        path: filePath,
        name: 'session-test.md',
        content: '# one\n\n# two\n\n# three',
        encoding: 'utf-8',
        bom: false,
        eol: '\n',
        hash: 'test',
        size: 24,
        mtimeMs: Date.now(),
        readOnly: false,
      }), { status: 200, headers: { 'content-type': 'application/json' } })
    }
    return new Response(JSON.stringify({ ok: true }), { status: 200, headers: { 'content-type': 'application/json' } })
  }
  try {
    store.getState().host = { platform: 'win32' }
    store.getState().docs = []
    store.getState().activeId = null
    await store.restoreSession()
    const doc = store.activeDoc()
    assert.equal(doc?.name, 'session-test.md')
    assert.equal(doc?.preview, false)
    assert.deepEqual(doc?.cursor, { line: 4, column: 3 })
    assert.equal(doc?.scrollTop, 120)
  } finally {
    store.getState().host = null
    globalThis.fetch = originalFetch
    stored.delete(sessionKey)
    stored.delete(positionsKey)
  }
})

test('dirty session documents restore without opening the autosave prompt', async () => {
  const originalFetch = globalThis.fetch
  const sessionKey = 'dsh.ai-notepad.session.v1'
  stored.set(sessionKey, JSON.stringify({
    docs: [{
      id: 'doc-session-draft',
      name: 'draft.md',
      path: null,
      dirty: true,
      preview: false,
      cursor: { line: 2, column: 4 },
      scrollTop: 80,
    }],
    activeId: 'doc-session-draft',
    at: Date.now(),
  }))
  globalThis.fetch = async (url, init) => {
    const body = init?.body ? JSON.parse(init.body) : null
    if (String(url).endsWith('/autosave') && body?.action === 'read') {
      return new Response(JSON.stringify({ ok: true, content: 'draft still open' }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      })
    }
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    })
  }
  try {
    store.getState().host = { platform: 'win32' }
    store.getState().docs = []
    store.getState().activeId = null
    store.getState().autosaves = [{
      id: 'doc-session-draft',
      name: 'draft.md',
      path: null,
      size: 17,
      updatedAt: Date.now(),
    }]
    store.getState().autosaveOpen = false
    await store.restoreSession()
    const doc = store.activeDoc()
    assert.equal(doc?.name, 'draft.md')
    assert.equal(doc?.content, 'draft still open')
    assert.equal(doc?.dirty, true)
    assert.equal(store.getState().autosaveOpen, false)
    assert.equal(store.getState().autosaves.length, 0)
  } finally {
    store.getState().host = null
    globalThis.fetch = originalFetch
    store.getState().autosaves = []
    store.getState().autosaveOpen = false
    stored.delete(sessionKey)
  }
})

test('autosaves outside the saved session are restored as open tabs without a prompt', async () => {
  const originalFetch = globalThis.fetch
  globalThis.fetch = async (url, init) => {
    const body = init?.body ? JSON.parse(init.body) : null
    if (String(url).endsWith('/autosave') && body?.action === 'read') {
      return new Response(JSON.stringify({ ok: true, content: 'lost draft content' }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      })
    }
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    })
  }
  try {
    store.getState().docs = []
    store.getState().activeId = null
    store.getState().autosaves = [{ id: 'doc-unmatched-crash', name: 'lost.md', size: 18, updatedAt: Date.now() }]
    store.getState().autosaveOpen = false
    stored.delete('dsh.ai-notepad.session.v1')
    await store.restoreSession()
    const doc = store.activeDoc()
    assert.equal(doc?.name, 'lost.md')
    assert.equal(doc?.content, 'lost draft content')
    assert.equal(doc?.dirty, true)
    assert.equal(store.getState().autosaveOpen, false)
    assert.equal(store.getState().autosaves.length, 0)
  } finally {
    store.getState().host = null
    store.getState().autosaves = []
    store.getState().autosaveOpen = false
    globalThis.fetch = originalFetch
  }
})

test('session metadata keeps every open tab including clean untitled tabs', async () => {
  try {
    store.getState().host = { platform: 'win32' }
    store.getState().docs = []
    store.getState().activeId = null
    store.newFile()
    const first = store.activeDoc()
    store.updateDocContent(first.id, 'unsaved draft', null, null, { line: 1, column: 1 })
    store.newFile()
    await new Promise(resolve => setTimeout(resolve, 450))
    const saved = JSON.parse(stored.get('dsh.ai-notepad.session.v1'))
    assert.equal(saved.docs.length, 2)
    assert.equal(saved.docs.some(item => item.path === null && item.name), true)
    assert.equal(saved.docs.some(item => 'content' in item), false)
  } finally {
    store.getState().host = null
    store.getState().docs = []
    store.getState().activeId = null
    stored.delete('dsh.ai-notepad.session.v1')
  }
})

test('dirty edits schedule an autosave request without keeping a second copy', async () => {
  const originalFetch = globalThis.fetch
  let autosaveBody = null
  globalThis.fetch = async (url, init) => {
    if (String(url).endsWith('/autosave')) autosaveBody = JSON.parse(init.body)
    return new Response(JSON.stringify({ ok: true }), { status: 200, headers: { 'content-type': 'application/json' } })
  }
  try {
    store.getState().host = { platform: 'win32' }
    store.newFile()
    const doc = store.activeDoc()
    store.updateDocContent(doc.id, 'crash-safe draft', null, null, { line: 1, column: 1 })
    await new Promise(resolve => setTimeout(resolve, 1200))
    assert.equal(autosaveBody?.action, 'save')
    assert.equal(autosaveBody?.content, 'crash-safe draft')
  } finally {
    store.getState().host = null
    globalThis.fetch = originalFetch
  }
})
