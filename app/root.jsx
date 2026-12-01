import {
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  isRouteErrorResponse,
  useRouteError,
} from '@remix-run/react';
import '@fontsource/montserrat/latin-400.css';
import '@fontsource/montserrat/latin-500.css';
import '@fontsource/montserrat/latin-600.css';
import '@fontsource/montserrat/latin-700.css';
import '@fontsource/montserrat/latin-800.css';
import '@fontsource/cormorant-garamond/latin-600.css';
import { SiteFooter } from '~/components/site-footer';
import { SiteHeader } from '~/components/site-header';
import { baseMeta } from '~/utils/meta';
import './global.css';

export const links = () => [
  { rel: 'manifest', href: '/manifest.json' },
  { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
  { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
  { rel: 'apple-touch-icon', href: '/icon-256.png', sizes: '256x256' },
];

function Document({ children }) {
  return (
    <html lang="es">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#000000" />
        <meta name="color-scheme" content="dark" />
        <Meta />
        <Links />
      </head>
      <body>
        <a className="skip-link" href="#contenido">
          Saltar al contenido
        </a>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <Document>
      <Outlet />
    </Document>
  );
}

export const meta = ({ error }) =>
  error ? baseMeta({ title: 'Página no encontrada', path: '/' }) : [];

export function ErrorBoundary() {
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;

  return (
    <Document>
      <SiteHeader />
      <main id="contenido" className="error-page">
        <p className="error-code">{notFound ? '404' : 'Error'}</p>
        <h1>{notFound ? 'Esta página no existe.' : 'Algo salió mal.'}</h1>
        <p>
          {notFound
            ? 'Puede que el enlace esté roto o que la página se haya movido.'
            : 'Intenta de nuevo en unos minutos.'}
        </p>
        <Link className="error-link" to="/">
          Volver al inicio
        </Link>
      </main>
      <SiteFooter />
    </Document>
  );
}
