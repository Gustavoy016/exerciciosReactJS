import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import Ex1 from './componentes/Ex1.jsx'
import Ex2 from './componentes/Ex2.jsx'
import Ex3 from './componentes/Ex3.jsx'
import Ex4 from './componentes/Ex4.jsx'
import Ex5 from './componentes/Ex5.jsx'
import Ex6 from './componentes/Ex6.jsx'
import Ex7 from './componentes/Ex7.jsx'
import Ex8 from './componentes/Ex8.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Ex8/>
    <Ex4/>
  </StrictMode>,
)
