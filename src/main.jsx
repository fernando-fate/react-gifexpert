import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'

import GifExpertApp from './GifExpertApp.jsx'

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  <GifExpertApp />
  // </StrictMode>
)

// http-server npm para levantar la aplicacion en desarrollo que esta en el dist
