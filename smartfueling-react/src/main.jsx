import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext'
import { FuelingProvider } from './context/FuelingContext'
import { ErrorProvider } from './context/ErrorContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorProvider>
      <AuthProvider>
        <FuelingProvider>
          <App />
        </FuelingProvider>
      </AuthProvider>
    </ErrorProvider>
  </StrictMode>,
)
