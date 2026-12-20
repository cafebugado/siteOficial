import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import {
  createRouter,
  createRoute,
  createRootRoute,
  lazyRouteComponent,
  RouterProvider,
} from '@tanstack/react-router';
import Home from './pages/Home.tsx';
import { ThemeProvider } from './context/ThemeContext';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import RootLayout from './components/layout/RootLayout';
import { Toaster } from 'sonner';
import './index.css';

// Rotas
// A home fica no JS principal. As outras páginas viram arquivos separados,
// baixados só quando a rota é aberta (ou pré-carregados ao passar o mouse ou tocar no link).
const rootRoute = createRootRoute({ component: RootLayout });

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Home,
});

const contatoRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/contato',
  component: lazyRouteComponent(() => import('./pages/ContactPage.tsx')),
});

const eventosRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/eventos',
  component: lazyRouteComponent(() => import('./pages/EventsPage.tsx')),
});

const notFoundRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '$',
  component: lazyRouteComponent(() => import('./pages/NotFound.tsx')),
});

const comunidadeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/comunidade',
  component: lazyRouteComponent(() => import('./pages/CommunityPage.tsx')),
});

const membroRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/comunidade/$id',
  component: lazyRouteComponent(() => import('./pages/MemberProfile.tsx')),
});

const routeTree = rootRoute.addChildren([indexRoute, contatoRoute, eventosRoute, comunidadeRoute, membroRoute, notFoundRoute]);

const router = createRouter({ routeTree, defaultPreload: 'intent' });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <RouterProvider router={router} />
      <Toaster position="top-right" richColors closeButton />
      <Analytics />
      <SpeedInsights />
    </ThemeProvider>
  </StrictMode>,
);
