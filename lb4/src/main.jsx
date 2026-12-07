import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './App.css'
import App from './App.jsx'
import ThemeProvider from './context/ThemeProvider.jsx'
import FiltersProvider from './context/FiltersProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <FiltersProvider>
          <App />
        </FiltersProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)
