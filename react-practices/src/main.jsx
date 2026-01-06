import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Sales from './sales'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Sales/>
    {/* <h1>Bismillah</h1> */}
  </StrictMode>,
)
