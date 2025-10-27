import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './_stylesheets/_global.scss';
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
