import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ThemeProvider } from './context/ThemeProvider.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <App />
      {/* <div className='bg-red-500 w-screen h-screen'>dllmf;sldmf;l</div> */}
    </ThemeProvider>
  </StrictMode>,
)
