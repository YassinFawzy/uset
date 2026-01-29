import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './_stylesheets/_global.scss';
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <App />
    </BrowserRouter>
  </StrictMode>,
)
