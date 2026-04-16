import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { TicketProvider } from './context/TicketContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TicketProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </TicketProvider>
  </StrictMode>,
)
