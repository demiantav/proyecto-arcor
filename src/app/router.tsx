/* eslint-disable react-refresh/only-export-components */
import { useEffect, useRef } from 'react';
import {
  createBrowserRouter,
  Navigate,
  Outlet,
  useLocation,
} from 'react-router-dom';
import { ForgotPasswordPage } from '@/features/auth/pages/ForgotPasswordPage';
import { LoginPage } from '@/features/auth/pages/LoginPage';
import { useAuth } from '@/features/auth/AuthContext';
import { CampaignEvidencePage } from '@/features/campaigns/pages/CampaignEvidencePage';
import { CampaignObjectiveListPage } from '@/features/campaigns/pages/CampaignObjectiveListPage';
import { CampaignPdvListPage } from '@/features/campaigns/pages/CampaignPdvListPage';
import { CompliancePage } from '@/features/compliance/pages/CompliancePage';
import { HelpPage } from '@/features/help/pages/HelpPage';
import { HomePage } from '@/features/home/pages/HomePage';
import { ObjectiveEvidencePage } from '@/features/objectives/pages/ObjectiveEvidencePage';
import { ObjectiveListPage } from '@/features/objectives/pages/ObjectiveListPage';
import { ObjectivePdvListPage } from '@/features/pdvs/pages/ObjectivePdvListPage';
import { StarPhotoEvidencePage } from '@/features/star-photo/pages/StarPhotoEvidencePage';
import { StarPhotoPdvListPage } from '@/features/star-photo/pages/StarPhotoPdvListPage';
import { NotFoundPage } from './pages/NotFoundPage';

function getPageTitle(pathname: string): string {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';

  if (cleanPath === '/') return 'Ruta Arcor';
  if (cleanPath === '/ingresar') return 'Ingresar · Ruta Arcor';
  if (cleanPath === '/recuperar-contrasena') return 'Restablecer contraseña · Ruta Arcor';
  if (cleanPath === '/inicio') return 'Inicio · Ruta Arcor';
  if (cleanPath === '/cumplimiento') return 'Cumplimiento · Ruta Arcor';
  if (cleanPath === '/ayuda') return 'Ayuda · Ruta Arcor';
  if (cleanPath === '/objetivos') return 'Objetivos · Ruta Arcor';
  if (/^\/objetivos\/[^/]+$/.test(cleanPath)) return 'Objetivos del comercio · Ruta Arcor';
  if (/^\/objetivos\/[^/]+\/[^/]+$/.test(cleanPath)) return 'Relevamiento · Ruta Arcor';
  if (cleanPath === '/campanas') return 'Campañas · Ruta Arcor';
  if (/^\/campanas\/[^/]+$/.test(cleanPath)) return 'Objetivos de campaña · Ruta Arcor';
  if (/^\/campanas\/[^/]+\/[^/]+$/.test(cleanPath)) {
    return 'Relevamiento de campaña · Ruta Arcor';
  }
  if (cleanPath === '/foto-estrella') return 'Foto Estrella · Ruta Arcor';
  if (/^\/foto-estrella\/[^/]+$/.test(cleanPath)) return 'Foto Estrella · Ruta Arcor';
  return 'Página no encontrada · Ruta Arcor';
}

function RootLayout() {
  const location = useLocation();
  const isFirstRender = useRef(true);

  useEffect(() => {
    document.title = getPageTitle(location.pathname);

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    document.getElementById('main-content')?.focus({ preventScroll: true });
  }, [location.pathname]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Saltar al contenido
      </a>
      <main id="main-content" className="app-main" tabIndex={-1}>
        <Outlet />
      </main>
    </>
  );
}

function HomeRedirect() {
  const { user } = useAuth();
  return <Navigate to={user ? '/inicio' : '/ingresar'} replace />;
}

function ProtectedLayout() {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    const from = `${location.pathname}${location.search}`;
    return <Navigate to="/ingresar" replace state={{ from }} />;
  }

  return <Outlet />;
}

function getBasename(): string {
  const base = import.meta.env.BASE_URL;
  if (base === '/') {
    return '/';
  }
  return base.replace(/\/$/, '');
}

export const router = createBrowserRouter(
  [
    {
      element: <RootLayout />,
      children: [
        { path: '/', element: <HomeRedirect /> },
        { path: '/ingresar', element: <LoginPage /> },
        { path: '/recuperar-contrasena', element: <ForgotPasswordPage /> },
        {
          element: <ProtectedLayout />,
          children: [
            { path: '/inicio', element: <HomePage /> },
            { path: '/objetivos', element: <ObjectivePdvListPage /> },
            { path: '/objetivos/:pdvId', element: <ObjectiveListPage /> },
            { path: '/objetivos/:pdvId/:objectiveId', element: <ObjectiveEvidencePage /> },
            { path: '/campanas', element: <CampaignPdvListPage /> },
            { path: '/campanas/:pdvId', element: <CampaignObjectiveListPage /> },
            { path: '/campanas/:pdvId/:objectiveId', element: <CampaignEvidencePage /> },
            { path: '/cumplimiento', element: <CompliancePage /> },
            { path: '/foto-estrella', element: <StarPhotoPdvListPage /> },
            { path: '/foto-estrella/:pdvId', element: <StarPhotoEvidencePage /> },
            { path: '/ayuda', element: <HelpPage /> },
          ],
        },
        { path: '*', element: <NotFoundPage /> },
      ],
    },
  ],
  { basename: getBasename() },
);
