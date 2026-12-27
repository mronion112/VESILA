#!/usr/bin/env node
// Zero-dependency browser QA for VESILA.
// Drives a local headless Chromium over the DevTools protocol to check every
// route for horizontal overflow, unlabeled controls and console errors across
// desktop, tablet and mobile viewports.
//
// Usage:
//   node scripts/qa-browser.mjs                 (dev server on http://127.0.0.1:5173)
//   BASE_URL=http://localhost:4173 ROUTES=/,/app node scripts/qa-browser.mjs
//   SHOTS=/tmp/vesila-shots node scripts/qa-browser.mjs
//   PREMIUM=1 node scripts/qa-browser.mjs       (activates demo Professional plan first)
import { spawn } from 'node:child_process'
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const BASE_URL = (process.env.BASE_URL || 'http://127.0.0.1:5173').replace(/\/+$/, '')
const CHROME = process.env.CHROME || '/usr/bin/chromium'
const PORT = Number(process.env.CDP_PORT || 9333)
const SHOTS = process.env.SHOTS || ''
const PREMIUM = process.env.PREMIUM === '1'
const ROUTES = (process.env.ROUTES || [
  '/', '/app', '/app/tasks', '/app/tasks/BD-204', '/app/tasks/BD-203', '/app/enterprise', '/app/assistant',
  '/app/portfolio', '/app/learning', '/app/profile', '/app/premium', '/app/mentor', '/app/org', '/app/customize',
  '/app/programs', '/app/careers', '/app/help', '/app/projects', '/app/calendar', '/app/notifications',
  '/app/assessment', '/app/onboarding', '/app/team-up', '/app/interview', '/app/events'
].join(',')).split(',').map(route => route.trim()).filter(Boolean)
const VIEWPORTS = (process.env.VIEWPORTS || '1440x900,768x1024,390x844').split(',').map(pair => {
  const [width, height] = pair.split('x').map(Number)
  return { width, height }
})

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))

const MEASURE = `(() => {
  const vw = window.innerWidth;
  const doc = document.documentElement;
  const offenders = [];
  for (const el of document.querySelectorAll('body *')) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    if (r.right <= 0) continue;
    if (el.closest('details:not([open])')) continue;
    const style = getComputedStyle(el);
    if (style.position === 'fixed') continue;
    if (r.right > vw + 1) {
      let parent = el.parentElement, skip = false;
      while (parent && parent !== document.body) {
        const ps = getComputedStyle(parent);
        const pr = parent.getBoundingClientRect();
        if (/(auto|scroll)/.test(ps.overflowX)) { skip = true; break; }
        // Off-canvas fixed drawers (mobile sidebar) never create page scroll.
        if ((ps.position === 'fixed' || ps.position === 'absolute') && (pr.right <= 1 || pr.left >= vw)) { skip = true; break; }
        parent = parent.parentElement;
      }
      if (skip) continue;
      offenders.push({ tag: el.tagName.toLowerCase(), cls: String(el.className || '').slice(0, 70), right: Math.round(r.right), left: Math.round(r.left) });
    }
  }
  const unique = [];
  const seen = new Set();
  for (const o of offenders) { const k = o.tag + '.' + o.cls; if (!seen.has(k)) { seen.add(k); unique.push(o); } }
  const unnamed = [...document.querySelectorAll('button, a[href], [role="button"]')].filter(el => {
    if (el.disabled || el.getAttribute('aria-hidden') === 'true') return false;
    if (el.closest('details:not([open])') || el.closest('[aria-hidden="true"]')) return false;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return false;
    const txt = (el.innerText || '').trim();
    const aria = el.getAttribute('aria-label') || el.getAttribute('title') || el.getAttribute('aria-labelledby');
    const image = el.querySelector('img[alt]:not([alt=""])');
    return !txt && !aria && !image;
  }).slice(0, 6).map(el => el.tagName.toLowerCase() + '.' + String(el.className || '').slice(0, 50));
  return JSON.stringify({
    lang: document.documentElement.lang,
    title: document.title,
    appMounted: Boolean(document.querySelector('#root')?.childElementCount),
    h1: (document.querySelector('h1')?.innerText || document.querySelector('.landing h1')?.innerText || '').trim().slice(0, 70),
    scrollWidth: doc.scrollWidth, vw,
    overflow: unique.slice(0, 8),
    unnamed
  });
})()`

async function main() {
  const profile = await mkdtemp(join(tmpdir(), 'vesila-qa-'))
  const chrome = spawn(CHROME, [
    '--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', '--hide-scrollbars',
    `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, 'about:blank'
  ], { stdio: 'ignore' })

  let version
  for (let i = 0; i < 60; i += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${PORT}/json/version`)
      if (response.ok) { version = await response.json(); break }
    } catch { /* Chromium is still starting. */ }
    await sleep(150)
  }
  if (!version) throw new Error('Chromium did not expose a DevTools endpoint.')

  const ws = new WebSocket(version.webSocketDebuggerUrl)
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = () => reject(new Error('CDP socket failed')) })
  let sequence = 0
  const pending = new Map()
  const listeners = []
  ws.onmessage = event => {
    const message = JSON.parse(event.data)
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id)
      pending.delete(message.id)
      message.error ? reject(new Error(message.error.message)) : resolve(message.result)
    } else if (message.method) {
      for (const listener of listeners) listener(message)
    }
  }
  const CDP_TIMEOUT_MS = Number(process.env.CDP_TIMEOUT_MS || 25_000)
  const send = (method, params = {}, sessionId) => new Promise((resolve, reject) => {
    sequence += 1
    const id = sequence
    // A stalled page (blocking dialog, infinite render) must never hang the whole
    // audit, so every DevTools command has a hard timeout.
    const timer = setTimeout(() => {
      if (!pending.has(id)) return
      pending.delete(id)
      reject(new Error(`CDP timeout after ${CDP_TIMEOUT_MS}ms: ${method}`))
    }, CDP_TIMEOUT_MS)
    pending.set(id, {
      resolve: value => { clearTimeout(timer); resolve(value) },
      reject: error => { clearTimeout(timer); reject(error) }
    })
    ws.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }))
  })

  const results = []
  let failures = 0
  try {
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' })
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true })
    await send('Page.enable', {}, sessionId)
    await send('Runtime.enable', {}, sessionId)
    await send('Log.enable', {}, sessionId)

    let currentErrors = []
    listeners.push(message => {
      if (message.sessionId !== sessionId) return
      if (message.method === 'Runtime.exceptionThrown') {
        currentErrors.push('exception: ' + (message.params.exceptionDetails?.exception?.description || message.params.exceptionDetails?.text || 'unknown'))
      }
      if (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error') {
        currentErrors.push('console: ' + message.params.args.map(arg => arg.value || arg.description || '').join(' ').slice(0, 200))
      }
      if (message.method === 'Log.entryAdded' && message.params.entry.level === 'error') {
        currentErrors.push('log: ' + String(message.params.entry.text).slice(0, 200))
      }
      // Auto-dismiss blocking JS dialogs so they cannot freeze the audit.
      if (message.method === 'Page.javascriptDialogOpening') {
        send('Page.handleJavaScriptDialog', { accept: true }, sessionId).catch(() => {})
      }
    })

    async function navigate(url) {
      currentErrors = []
      await send('Page.navigate', { url }, sessionId)
      await sleep(1200)
      const { result } = await send('Runtime.evaluate', { expression: 'document.readyState + ":" + location.pathname + location.search', returnByValue: true }, sessionId)
      return result?.value
    }

    if (PREMIUM) {
      await navigate(`${BASE_URL}/app`)
      await send('Runtime.evaluate', {
        expression: `(() => { try { const key='vesila-demo-v1'; const data=JSON.parse(localStorage.getItem(key)||'{}'); data.premium={...(data.premium||{}), active:true, planId:'professional', expiresAt:new Date(Date.now()+86400000*30).toISOString()}; localStorage.setItem(key, JSON.stringify(data)); return 'ok' } catch (e) { return String(e) } })()`,
        returnByValue: true
      }, sessionId)
    }

    for (const viewport of VIEWPORTS) {
      await send('Emulation.setDeviceMetricsOverride', { width: viewport.width, height: viewport.height, deviceScaleFactor: 1, mobile: viewport.width < 500 }, sessionId)
      for (const route of ROUTES) {
        // One broken route must not abort the whole audit.
        try {
          await navigate(BASE_URL + route)
          await sleep(500)
          const { result } = await send('Runtime.evaluate', { expression: MEASURE, returnByValue: true }, sessionId)
          let data
          try { data = JSON.parse(result.value) } catch { data = { error: 'measure failed' } }
          const errors = [...currentErrors]
          // A navigation failure or a blank root is a hard failure, not a pass.
          if (!data.appMounted) errors.push('page did not render (blank root)')
          const overflow = Boolean(data.scrollWidth > data.vw + 1 || (data.overflow && data.overflow.length))
          const ok = !overflow && errors.length === 0
          if (!ok) failures += 1
          results.push({ route, viewport: `${viewport.width}x${viewport.height}`, ok, overflow, errors, data })
          if (SHOTS) {
            const { data: shot } = await send('Page.captureScreenshot', { format: 'png' }, sessionId)
            await writeFile(join(SHOTS, `${viewport.width}${route.replace(/[^a-z0-9]+/gi, '-') || 'home'}.png`), Buffer.from(shot, 'base64'))
          }
        } catch (error) {
          failures += 1
          results.push({ route, viewport: `${viewport.width}x${viewport.height}`, ok: false, overflow: false, errors: [`qa: ${error.message}`], data: {} })
          // The page may be stuck; reset the target before continuing.
          try { await send('Page.stopLoading', {}, sessionId) } catch { /* noop */ }
        }
      }
    }
  } finally {
    try { ws.close() } catch { /* noop */ }
    chrome.kill('SIGKILL')
    await rm(profile, { recursive: true, force: true }).catch(() => {})
  }

  for (const item of results) {
    const status = item.ok ? 'PASS' : 'FAIL'
    console.log(`${status} ${item.viewport.padEnd(9)} ${item.route.padEnd(22)} ${item.data.h1 ? String(item.data.h1).slice(0, 48) : ''}`)
    if (item.overflow) console.log(`     overflow scrollWidth=${item.data.scrollWidth} vw=${item.data.vw} ${JSON.stringify(item.data.overflow)}`)
    for (const error of item.errors) console.log(`     ${error}`)
    if (item.data.unnamed?.length) console.log(`     unnamed buttons: ${JSON.stringify(item.data.unnamed)}`)
  }
  console.log(`\n${results.length - failures}/${results.length} checks passed`)
  process.exit(failures ? 1 : 0)
}

main().catch(error => { console.error(error); process.exit(1) })
