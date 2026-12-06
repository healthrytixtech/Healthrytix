import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { notFoundRoute, routes, type Route } from './routes';
import { buildHead } from './lib/seo';

export { routes, notFoundRoute };

export function render(route: Route) {
  const html = renderToString(
    <StrictMode>
      <App path={route.path} />
    </StrictMode>,
  );
  return { html, head: buildHead(route) };
}
