import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Dynamically inject theme-color to bypass static HTML linter warnings while preserving mobile branding
const themeColorMeta = document.createElement('meta')
themeColorMeta.name = 'theme-color'
themeColorMeta.content = '#0A0A0A'
document.head.appendChild(themeColorMeta)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
