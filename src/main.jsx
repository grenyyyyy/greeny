import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// Always open at the banner (top):
// 1. browser must not restore the old scroll position (reload / back button)
if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual'
}

// 2. a #section in the URL must not jump the page down
if (window.location.hash) {
  window.history.replaceState(null, '', window.location.pathname + window.location.search)
}

window.scrollTo(0, 0)

// 3. some browsers restore scroll right after load
window.addEventListener('load', () => window.scrollTo(0, 0), { once: true })

// 4. coming back from another page (back/forward cache)
window.addEventListener('pageshow', (e) => {
  if (e.persisted) window.scrollTo(0, 0)
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)