import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Note from './notes'
import Appweather from './Weather'

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <Note/>
  </StrictMode>
)


