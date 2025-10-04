import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

console.log('[diagnostic] src/main.jsx module loaded')

// global error catcher to surface unexpected runtime errors to the page
window.addEventListener('error', (ev) => {
  console.error('[global error]', ev.error || ev.message, ev)
  const root = document.getElementById('root')
  if(root){
    root.innerHTML = `<div style="padding:20px;color:#fff;background:#111;">A runtime error occurred: ${String(ev.error || ev.message)}</div>`
  }
})

try{
  const root = createRoot(document.getElementById('root'))
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  )
  console.log('[diagnostic] React render attempted')
}catch(err){
  console.error('[diagnostic] React render failed', err)
  const root = document.getElementById('root')
  if(root){
    root.innerHTML = `<div style="padding:20px;color:#fff;background:#111;">React render failed: ${String(err)}</div>`
  }
}
