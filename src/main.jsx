import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { WorldCupProvider } from './context/contextApi.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <WorldCupProvider>
      <App />
    </WorldCupProvider>
  </StrictMode>,
)
