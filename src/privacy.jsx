import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { LangProvider } from './i18n/index.jsx';
import { Privacy } from './pages/Privacy.jsx';
import './styles/common.css';
import './styles/privacy.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LangProvider><Privacy /></LangProvider>
  </StrictMode>,
);
