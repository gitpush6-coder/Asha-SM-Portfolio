import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Set initial theme immediately to dark mode
const savedTheme = localStorage.getItem('aasha_theme')
const initialTheme = (!savedTheme || savedTheme === 'light') ? 'dark' : savedTheme
localStorage.setItem('aasha_theme', initialTheme)
document.documentElement.setAttribute('data-theme', initialTheme)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
