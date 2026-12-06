import { findRoute } from './routes';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

export default function App({ path }: { path: string }) {
  const route = findRoute(path);
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[100] rounded-lg bg-navy px-4 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Header path={route.path} />
      <main id="main" tabIndex={-1} className="outline-none">
        {route.render()}
      </main>
      <Footer />
    </>
  );
}
