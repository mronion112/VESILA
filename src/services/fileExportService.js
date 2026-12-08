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
        <title>${escapeHtml(title)}</title>
        <style>
          @page { size: ${pageSize}; margin: 14mm; }
          * { box-sizing: border-box; }
          body { margin: 0; background: #edf2fa; color: #142a4c; font-family: Arial, "DejaVu Sans", sans-serif; }
          .print-toolbar { position: sticky; top: 0; display: flex; justify-content: center; padding: 12px; background: #102f5e; }
          .print-toolbar button { padding: 10px 16px; border: 0; border-radius: 8px; color: #102f5e; background: #fff; font-weight: 700; cursor: pointer; }
          .print-sheet { max-width: 920px; min-height: 800px; margin: 24px auto; padding: 44px; background: #fff; box-shadow: 0 12px 36px #102f5e20; }
          .print-brand { display: flex; align-items: center; gap: 10px; color: #163766; font-size: 13px; font-weight: 800; letter-spacing: .12em; }
          .print-brand-mark { display: grid; width: 34px; height: 34px; place-items: center; border-radius: 10px; color: #fff; background: #2864e8; font-size: 18px; }
          .print-kicker { margin: 30px 0 8px; color: #2864e8; font-size: 10px; font-weight: 800; letter-spacing: .16em; }
          .print-sheet h1 { margin: 0; color: #102747; font-size: 32px; line-height: 1.15; }
          .print-subtitle { margin: 8px 0 22px; color: #63748e; font-size: 14px; }
          .print-section { margin-top: 24px; }
          .print-section h2 { margin: 0 0 10px; padding-bottom: 8px; border-bottom: 1px solid #dce5f2; color: #163766; font-size: 15px; }
          .print-grid { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 10px 20px; }
          .print-field { padding: 9px 0; border-bottom: 1px solid #edf1f7; }
          .print-field small { display: block; margin-bottom: 4px; color: #72829a; font-size: 9px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
          .print-field b { color: #1e3557; font-size: 12px; overflow-wrap: anywhere; }
          .print-stat-row { display: grid; grid-template-columns: repeat(3,1fr); gap: 10px; margin-top: 18px; }
          .print-stat { padding: 13px; border-radius: 10px; background: #eff5ff; }
          .print-stat b { display: block; color: #2864e8; font-size: 22px; }
          .print-stat small { color: #63748e; font-size: 9px; }
          .print-list { margin: 0; padding-left: 18px; }
          .print-list li { margin: 8px 0; color: #304767; font-size: 11px; line-height: 1.5; }
          .print-muted { color: #71819a; font-size: 10px; line-height: 1.55; }
          .print-footer { margin-top: 34px; padding-top: 12px; border-top: 1px solid #dce5f2; color: #77869b; font-size: 9px; line-height: 1.5; }
          .certificate-sheet { display: flex; min-height: 660px; align-items: center; justify-content: center; padding: 24px; border: 2px solid #2864e8; background: linear-gradient(135deg,#fff 0%,#f7faff 100%); text-align: center; }
          .certificate-inner { width: 100%; padding: 48px 40px; border: 1px solid #b8c9e6; }
          .certificate-inner .print-brand { justify-content: center; }
          .certificate-seal { display: grid; width: 58px; height: 58px; margin: 0 auto 17px; place-items: center; border: 2px solid #38c895; border-radius: 50%; color: #087d65; font-size: 27px; }
          .certificate-inner .print-kicker { margin-top: 17px; }
          .certificate-inner h1 { margin: 10px 0 15px; color: #173967; font-family: Georgia, serif; font-size: 36px; font-weight: 500; }
          .certificate-name { margin: 22px 0 12px; color: #173967; font-family: Georgia, serif; font-size: 30px; }
          .certificate-copy { max-width: 660px; margin: 0 auto; color: #526782; font-size: 13px; line-height: 1.7; }
          .certificate-program { margin: 14px 0 23px; color: #173967; font-size: 15px; font-weight: 700; }
          .certificate-stats { display: flex; justify-content: center; gap: 34px; margin: 22px auto; color: #526782; font-size: 10px; }
          .certificate-stats b { display: block; margin-top: 5px; color: #173967; font-size: 14px; }
          .certificate-date { margin-top: 20px; color: #526782; font-size: 11px; }
          .certificate-disclaimer { margin: 24px auto 0; color: #8190a4; font-size: 9px; line-height: 1.5; }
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
