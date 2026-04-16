import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { TicketProvider } from './context/TicketContext.tsx'
import { AuthProvider } from './context/AuthContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <TicketProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </TicketProvider>
    </AuthProvider>
  </StrictMode>,
)
