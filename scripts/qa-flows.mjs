#!/usr/bin/env node
// Zero-dependency interaction QA for VESILA.
// Exercises real user flows through the DevTools protocol (click, type, submit)
// so regressions in behaviour (not only layout) are caught automatically.
//
// Usage:
//   node scripts/qa-flows.mjs                       (dev server on http://127.0.0.1:5173)
//   BASE_URL=http://localhost:4173 node scripts/qa-flows.mjs
import { spawn } from 'node:child_process'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const BASE_URL = (process.env.BASE_URL || 'http://127.0.0.1:5173').replace(/\/+$/, '')
const CHROME = process.env.CHROME || '/usr/bin/chromium'
const PORT = Number(process.env.CDP_PORT || 9444)
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))

const results = []
function check(name, passed, detail = '') {
  results.push({ name, passed, detail })
  console.log(`${passed ? 'PASS' : 'FAIL'} ${name}${passed || !detail ? '' : ` — ${detail}`}`)
}

async function main() {
  const profile = await mkdtemp(join(tmpdir(), 'vesila-flows-'))
  const chrome = spawn(CHROME, [
    '--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', '--hide-scrollbars',
    `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, 'about:blank'
  ], { stdio: 'ignore' })

  let version
  for (let i = 0; i < 80; i += 1) {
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
  const send = (method, params = {}, sessionId) => new Promise((resolve, reject) => {
    sequence += 1
    const id = sequence
    const timer = setTimeout(() => {
      if (!pending.has(id)) return
      pending.delete(id)
      reject(new Error(`CDP timeout: ${method}`))
    }, 25_000)
    pending.set(id, {
      resolve: value => { clearTimeout(timer); resolve(value) },
      reject: error => { clearTimeout(timer); reject(error) }
    })
    ws.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }))
  })

  try {
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' })
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true })
    await send('Page.enable', {}, sessionId)
    await send('Runtime.enable', {}, sessionId)
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false }, sessionId)
    listeners.push(message => {
      if (message.sessionId !== sessionId) return
      if (message.method === 'Page.javascriptDialogOpening') {
        send('Page.handleJavaScriptDialog', { accept: true }, sessionId).catch(() => {})
      }
    })

    const evaluate = async expression => {
      const { result } = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true }, sessionId)
      return result?.value
    }
    const go = async path => {
      await send('Page.navigate', { url: BASE_URL + path }, sessionId)
      await sleep(1100)
    }
    const clickText = async text => evaluate(`(() => {
      const el = [...document.querySelectorAll('button, a, [role="button"]')]
        .find(node => node.innerText && node.innerText.trim().includes(${JSON.stringify(text)}));
      if (!el) return false;
      el.click();
      return true;
    })()`)
    const clickSel = async selector => evaluate(`(() => { const el = document.querySelector(${JSON.stringify(selector)}); if (!el) return false; el.click(); return true })()`)
    const typeInto = async (selector, text) => {
      const ok = await evaluate(`(() => { const el = document.querySelector(${JSON.stringify(selector)}); if (!el) return false; el.focus(); return true })()`)
      if (!ok) return false
      await send('Input.insertText', { text }, sessionId)
      await sleep(120)
      return true
    }

    // Reset demo state so flows run from the documented starting point.
    await go('/app')
    await evaluate(`(() => { localStorage.clear(); return true })()`)
    await send('Page.reload', {}, sessionId)
    await sleep(1200)

    // 1. Landing → workspace navigation.
    await go('/')
    const landed = await evaluate(`Boolean(document.querySelector('.landing'))`)
    await clickText('Open workspace')
    await sleep(900)
    check('landing CTA opens the workspace', landed && (await evaluate(`location.pathname.startsWith('/app')`)), `path=${await evaluate('location.pathname')}`)

    // 2. Theme toggle persists and applies the dark class.
    await clickSel('.theme-toggle')
    await sleep(250)
    check('theme toggle applies dark mode', await evaluate(`document.documentElement.classList.contains('vesila-dark-mode')`))
    await clickSel('.theme-toggle')
    await sleep(200)

    // 3. Language switch updates the document language.
    await evaluate(`(() => { const b=[...document.querySelectorAll('.app-language-switch button')].find(x=>x.textContent.trim()==='VI'); b&&b.click(); return true })()`)
    await sleep(250)
    check('language switch sets html lang=vi', (await evaluate(`document.documentElement.lang`)) === 'vi')
    await evaluate(`(() => { const b=[...document.querySelectorAll('.app-language-switch button')].find(x=>x.textContent.trim()==='EN'); b&&b.click(); return true })()`)
    await sleep(200)

    // 4. AI Mentor textarea accepts typing (regression: controlled input had no onChange).
    await go('/app/assistant')
    const typed = await typeInto('.assistant-input textarea', 'How do I start my market research?')
    await sleep(200)
    const textareaValue = await evaluate(`document.querySelector('.assistant-input textarea')?.value || ''`)
    check('AI Mentor textarea accepts typed input', typed && textareaValue.length > 0, `value="${String(textareaValue).slice(0, 40)}"`)

    // 4b. Task draft saving shows feedback.
    await go('/app/tasks/BD-204')
    await sleep(300)
    await typeInto('.submission-editor', 'Draft notes for the partner shortlist.')
    await sleep(200)
    await clickText('Save draft')
    await sleep(500)
    const toastVisible = await evaluate(`Boolean(document.querySelector('.toast'))`)
    check('saving a task draft shows a toast', toastVisible)

    // 5. Switch to Mentor role via the sidebar role popover, then create a task.
    await clickSel('.profile-switch')
    await sleep(300)
    await evaluate(`(() => {
      const btn = [...document.querySelectorAll('.role-popover button')]
        .find(node => node.innerText.trim().startsWith('Mentor'));
      if (!btn) return false;
      btn.click();
      return true;
    })()`)
    await sleep(800)
    check('role switch renders the mentor workspace', (await evaluate(`document.body.innerText`)).includes('MENTOR WORKSPACE'))
    await go('/app/tasks')
    await sleep(400)
    const beforeCount = await evaluate(`document.querySelectorAll('.task-card').length`)
    await clickText('Create task')
    await sleep(300)
    await typeInto('.modal-card input[required]', 'QA flow task')
    await sleep(150)
    await clickText('Create and assign')
    await sleep(700)
    const afterCount = await evaluate(`document.querySelectorAll('.task-card').length`)
    const hasNewTask = await evaluate(`document.body.innerText.includes('QA flow task')`)
    check('mentor can create a task', hasNewTask && afterCount === beforeCount + 1, `before=${beforeCount} after=${afterCount}`)

    // 7. Mark all notifications as read clears the unread dot.
    await go('/app/notifications')
    await sleep(300)
    await clickText('Mark all as read')
    await sleep(500)
    const unread = await evaluate(`document.querySelectorAll('.notification-row.unread').length`)
    check('mark all as read clears unread notifications', unread === 0, `unread=${unread}`)

    // 8. Mobile menu opens and closes.
    await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true }, sessionId)
    await go('/app')
    await sleep(400)
    await clickSel('.menu-trigger')
    await sleep(350)
    const opened = await evaluate(`Boolean(document.querySelector('.sidebar.open'))`)
    await clickSel('.sidebar-scrim')
    await sleep(350)
    const closed = await evaluate(`!document.querySelector('.sidebar.open')`)
    check('mobile sidebar opens and closes', opened && closed, `opened=${opened} closed=${closed}`)
  } finally {
    try { ws.close() } catch { /* noop */ }
    chrome.kill('SIGKILL')
    await rm(profile, { recursive: true, force: true }).catch(() => {})
  }

  const failed = results.filter(item => !item.passed)
  console.log(`\n${results.length - failed.length}/${results.length} flows passed`)
  process.exit(failed.length ? 1 : 0)
}

main().catch(error => { console.error(error); process.exit(1) })
