import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { LangProvider } from './i18n/index.jsx';
import { Home } from './pages/Home.jsx';
import './styles/common.css';
import './styles/home.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LangProvider><Home /></LangProvider>
  </StrictMode>,
);
