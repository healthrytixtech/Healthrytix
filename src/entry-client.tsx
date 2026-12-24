import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/inter/wght.css';
import '@fontsource-variable/manrope/wght.css';
import './index.css';
import App from './App';
import { findRoute } from './routes';

const container = document.getElementById('root')!;
const path = window.location.pathname;
const app = (
  <StrictMode>
    <App path={path} />
  </StrictMode>
);

if (container.firstElementChild) {
  // Production: the page was pre-rendered, so attach to the existing markup.
  hydrateRoot(container, app);
} else {
  // Development (vite dev server): render from scratch.
  document.title = findRoute(path).title;
  createRoot(container).render(app);
}
