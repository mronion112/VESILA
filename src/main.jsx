import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { AppProvider } from './context/AppContext.jsx'
import './styles.css'
import './theme/colors.css'
import './theme/typography.css'

if (/Android/i.test(navigator.userAgent)) document.documentElement.classList.add('android-app')

createRoot(document.getElementById('root')).render(
  <React.StrictMode><BrowserRouter><AppProvider><App /></AppProvider></BrowserRouter></React.StrictMode>
)
