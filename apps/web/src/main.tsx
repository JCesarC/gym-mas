import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { App } from './App';
import './index.css';
import { applyTheme, getTheme } from './theme';

const root = document.getElementById('root');
if (!root) throw new Error('Missing #root element');

applyTheme(getTheme());

createRoot(root).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
