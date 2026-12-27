import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { AppProvider } from './context/AppContext.jsx'
import { brandAsset } from './theme/designConfig.js'
import './styles.css'
import './theme/designConfig.css'
import './theme/polish.css'

document.querySelectorAll('link[rel~="icon"]').forEach(link => {
  const size = link.getAttribute('sizes')
  const href = size === 'any' ? brandAsset('favicon')
    : size === '16x16' ? brandAsset('favicon16')
      : size === '32x32' ? brandAsset('favicon32')
        : size === '48x48' ? brandAsset('favicon48')
          : size === '64x64' ? brandAsset('favicon64')
            : size === '180x180' ? brandAsset('favicon180')
              : size === '192x192' ? brandAsset('favicon192') : null
  if (href) link.href = href
})
document.querySelectorAll('link[rel~="apple-touch-icon"]').forEach(link => { link.href = brandAsset('favicon180') })
const manifestLink = document.querySelector('link[rel="manifest"]')
if (manifestLink) manifestLink.href = brandAsset('manifest')

if (/Android/i.test(navigator.userAgent)) document.documentElement.classList.add('android-app')

createRoot(document.getElementById('root')).render(
  <React.StrictMode><BrowserRouter><AppProvider><App /></AppProvider></BrowserRouter></React.StrictMode>
)
