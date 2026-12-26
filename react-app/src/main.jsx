import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../../js/storage.js'
import '../../css/tokens.css'
import '../../css/base.css'
import '../../css/components.css'
import '../../css/responsive.css'
import '../../css/pages.css'
import '../../css/motion.css'
import '../../css/platform.css'
import App from './App.jsx'

import SiteLayout from './components/SiteLayout.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SiteLayout>
      <App />
    </SiteLayout>
  </StrictMode>,
)
