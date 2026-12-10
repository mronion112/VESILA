import designConfigCss from '../theme/designConfig.css?inline'

const designConfigRoot = designConfigCss.match(/:root\s*\{[^}]*\}/)?.[0] || ''

export function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character])
}

export function downloadTextFile(filename, content, mimeType = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.style.display = 'none'
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

// Browsers render this print view as a real, selectable-text PDF when the user
// chooses “Save as PDF” in the native print dialog.
export function openPrintPdf(title, content, { landscape = false } = {}) {
  const printWindow = window.open('', '_blank', 'popup,width=960,height=760')
  if (!printWindow) return false

  const pageSize = landscape ? 'A4 landscape' : 'A4'
  printWindow.document.open()
  printWindow.document.write(`<!doctype html>
    <html lang="vi">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
        <link href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Roboto:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
        <title>${escapeHtml(title)}</title>
        <style>${designConfigRoot} html { font-size: var(--vesila-font-base-size); }</style>
        <style>
          @page { size: ${pageSize}; margin: 14mm; }
          * { box-sizing: border-box; }
          body { margin: 0; background: #edf2fa; color: #142a4c; font-family: var(--vesila-font-body); }
          h1,h2,h3,h4,h5,h6 { font-family: var(--vesila-font-display); }
          .print-toolbar { position: sticky; top: 0; display: flex; justify-content: center; padding: 12px; background: #102f5e; }
          .print-toolbar button { padding: 10px 16px; border: 0; border-radius: 8px; color: #102f5e; background: #fff; font-weight: 700; cursor: pointer; }
          .print-sheet { max-width: 920px; min-height: 800px; margin: 24px auto; padding: 44px; background: #fff; box-shadow: 0 12px 36px #102f5e20; }
          .print-brand { display: flex; align-items: center; gap: 10px; color: #163766; font-size:var(--vesila-font-size-14-3); font-weight: 800; letter-spacing: .12em; }
          .print-brand-mark { display: grid; width: 38px; height: 38px; place-items: center; border-radius: 0; background: transparent; }
          .print-brand-mark img { display: block; width: 100%; height: 100%; object-fit: contain; }
          .print-kicker { margin: 30px 0 8px; color: #2864e8; font-size:var(--vesila-font-size-11); font-weight: 800; letter-spacing: .16em; }
          .print-sheet h1 { margin: 0; color: #102747; font-size:var(--vesila-font-size-35-2); line-height: 1.15; }
          .print-subtitle { margin: 8px 0 22px; color: #63748e; font-size:var(--vesila-font-size-15-4); }
          .print-section { margin-top: 24px; }
          .print-section h2 { margin: 0 0 10px; padding-bottom: 8px; border-bottom: 1px solid #dce5f2; color: #163766; font-size:var(--vesila-font-size-16-5); }
          .print-grid { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 10px 20px; }
          .print-field { padding: 9px 0; border-bottom: 1px solid #edf1f7; }
          .print-field small { display: block; margin-bottom: 4px; color: #72829a; font-size:var(--vesila-font-size-10); font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
          .print-field b { color: #1e3557; font-size:var(--vesila-font-size-13); overflow-wrap: anywhere; }
          .print-stat-row { display: grid; grid-template-columns: repeat(3,1fr); gap: 10px; margin-top: 18px; }
          .print-stat { padding: 13px; border-radius: 10px; background: #eff5ff; }
          .print-stat b { display: block; color: #2864e8; font-size:var(--vesila-font-size-24-2); }
          .print-stat small { color: #63748e; font-size:var(--vesila-font-size-10); }
          .print-list { margin: 0; padding-left: 18px; }
          .print-list li { margin: 8px 0; color: #304767; font-size:var(--vesila-font-size-12); line-height: 1.5; }
          .print-muted { color: #71819a; font-size:var(--vesila-font-size-11); line-height: 1.55; }
          .print-footer { margin-top: 34px; padding-top: 12px; border-top: 1px solid #dce5f2; color: #77869b; font-size:var(--vesila-font-size-10); line-height: 1.5; }
          .certificate-sheet { display: flex; min-height: 660px; align-items: center; justify-content: center; padding: 24px; border: 2px solid #2864e8; background: linear-gradient(135deg,#fff 0%,#f7faff 100%); text-align: center; }
          .certificate-inner { width: 100%; padding: 48px 40px; border: 1px solid #b8c9e6; }
          .certificate-inner .print-brand { justify-content: center; }
          .certificate-seal { display: grid; width: 58px; height: 58px; margin: 0 auto 17px; place-items: center; border: 2px solid #38c895; border-radius: 50%; color: #087d65; font-size:var(--vesila-font-size-29-7); }
          .certificate-inner .print-kicker { margin-top: 17px; }
          .certificate-inner h1 { margin: 10px 0 15px; color: #173967; font-family: var(--vesila-font-display); font-size:var(--vesila-font-size-39-6); font-weight: 500; }
          .certificate-name { margin: 22px 0 12px; color: #173967; font-family: var(--vesila-font-display); font-size:var(--vesila-font-size-33); }
          .certificate-copy { max-width: 660px; margin: 0 auto; color: #526782; font-size:var(--vesila-font-size-14-3); line-height: 1.7; }
          .certificate-program { margin: 14px 0 23px; color: #173967; font-size:var(--vesila-font-size-16-5); font-weight: 700; }
          .certificate-stats { display: flex; justify-content: center; gap: 34px; margin: 22px auto; color: #526782; font-size:var(--vesila-font-size-11); }
          .certificate-stats b { display: block; margin-top: 5px; color: #173967; font-size:var(--vesila-font-size-15-4); }
          .certificate-date { margin-top: 20px; color: #526782; font-size:var(--vesila-font-size-12); }
          .certificate-disclaimer { margin: 24px auto 0; color: #8190a4; font-size:var(--vesila-font-size-10); line-height: 1.5; }
          .portfolio-print-sheet { min-height: 0; padding: 36px; }
          .portfolio-print-header { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding-bottom: 16px; border-bottom: 1px solid #dce5f2; color: #70819a; font-size:var(--vesila-font-size-10); font-weight: 800; letter-spacing: .1em; }
          .portfolio-print-header .print-brand { letter-spacing: .08em; }
          .portfolio-print-header .print-brand small { display: block; margin-top: 3px; color: #8190a4; font-size:var(--vesila-font-size-8); }
          .portfolio-print-cover { position: relative; overflow: hidden; margin-top: 20px; padding: 30px; border-radius: 14px; color: #fff; background: linear-gradient(130deg,#102e5c,#284b80); }
          .portfolio-print-cover:after { position: absolute; right: -50px; bottom: -135px; width: 280px; height: 280px; border: 30px solid #ffffff12; border-radius: 50%; content: ''; }
          .portfolio-print-cover .print-kicker { margin: 0 0 10px; color: #75e3bf; }
          .portfolio-print-cover h1 { position: relative; z-index: 1; color: #fff; font-size:var(--vesila-font-size-35-2); }
          .portfolio-print-cover>p { margin: 7px 0 20px; color: #dae5f7; font-size:var(--vesila-font-size-14-3); }
          .portfolio-print-meta { position: relative; z-index: 1; display: grid; grid-template-columns: 1fr 1.5fr .7fr; gap: 16px; padding-top: 17px; border-top: 1px solid #ffffff35; }
          .portfolio-print-meta span { display: grid; gap: 5px; }
          .portfolio-print-meta small { color: #b7c7e0; font-size:var(--vesila-font-size-9); letter-spacing: .1em; }
          .portfolio-print-meta b { color: #fff; font-size:var(--vesila-font-size-12); line-height: 1.35; }
          .portfolio-print-score { position: absolute; z-index: 1; top: 24px; right: 25px; display: flex; align-items: center; gap: 7px; color: #75e3bf; }
          .portfolio-print-score>b { font-size:var(--vesila-font-size-27-5); }
          .portfolio-print-score>span { color: #c5d2e6; font-size:var(--vesila-font-size-8); line-height: 1.4; }
          .portfolio-print-section { margin-top: 24px; }
          .portfolio-print-section-title { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; margin-bottom: 12px; }
          .portfolio-print-section-title small { color: #2864e8; font-size:var(--vesila-font-size-9); font-weight: 800; letter-spacing: .12em; }
          .portfolio-print-section-title h2 { margin: 4px 0 0; color: #17345f; font-size:var(--vesila-font-size-18-7); }
          .portfolio-print-section-title p { max-width: 45%; margin: 0; color: #71819a; font-size:var(--vesila-font-size-10); text-align: right; }
          .portfolio-print-skills { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 10px 18px; }
          .portfolio-print-skill>div { display: flex; justify-content: space-between; gap: 10px; margin-bottom: 5px; color: #52647e; font-size:var(--vesila-font-size-10); }
          .portfolio-print-skill b { color: #2864e8; }
          .portfolio-print-skill>i { display: block; height: 5px; overflow: hidden; border-radius: 8px; background: #e7edf6; }
          .portfolio-print-skill>i>em { display: block; height: 100%; border-radius: inherit; background: #2864e8; }
          .portfolio-print-evidence { display: grid; grid-template-columns: 28px minmax(0,1fr) 48px; gap: 12px; align-items: start; padding: 13px 0; border-top: 1px solid #e6edf6; break-inside: avoid; }
          .portfolio-print-evidence-index { display: grid; width: 27px; height: 27px; place-items: center; border-radius: 8px; color: #2864e8; background: #e9f0ff; font-size:var(--vesila-font-size-10); font-weight: 800; }
          .portfolio-print-evidence>div:nth-child(2)>small { color: #71819a; font-size:var(--vesila-font-size-9); }
          .portfolio-print-evidence h3 { margin: 4px 0 5px; color: #17345f; font-size:var(--vesila-font-size-13); }
          .portfolio-print-evidence p { margin: 0; color: #405572; font-size:var(--vesila-font-size-10); line-height: 1.5; white-space: pre-wrap; }
          .portfolio-print-feedback { display: grid; gap: 3px; margin-top: 7px; padding: 7px 9px; border-radius: 7px; background: #f0f5fc; color: #657792; font-size:var(--vesila-font-size-9); line-height: 1.4; }
          .portfolio-print-feedback b { color: #365880; }
          .portfolio-print-evidence>strong { color: #087b5b; font-size:var(--vesila-font-size-16-5); text-align: right; }
          .portfolio-print-evidence>strong small { display: block; color: #8290a4; font-size:var(--vesila-font-size-8); font-weight: 600; }
          .portfolio-print-footer { display: grid; gap: 4px; margin-top: 25px; padding-top: 12px; border-top: 1px solid #dce5f2; color: #71819a; font-size:var(--vesila-font-size-9); line-height: 1.5; }
          .portfolio-print-footer b { color: #385477; }
          @media print { .portfolio-print-sheet { padding: 0; } .portfolio-print-cover,.portfolio-print-evidence { break-inside: avoid; } }
          @media print { body { background: #fff; print-color-adjust: exact; -webkit-print-color-adjust: exact; } .print-toolbar { display: none !important; } .print-sheet { max-width: none; min-height: 0; margin: 0; padding: 0; box-shadow: none; } .certificate-sheet { min-height: 180mm; } }
          @media screen { .certificate-sheet { min-height: 660px; } }
        </style>
      </head>
      <body>
        <div class="print-toolbar"><button type="button" onclick="window.print()">${escapeHtml(title)} · Save as PDF</button></div>
        ${content}
      </body>
    </html>`)
  printWindow.document.close()
  printWindow.opener = null
  printWindow.setTimeout(() => {
    printWindow.focus()
    printWindow.print()
  }, 350)
  return true
}
