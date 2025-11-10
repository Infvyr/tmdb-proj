import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import PageLoading from '../features/loading/PageLoading';
import { BlankLayout } from '../shared/ui/layout/BlankLayout';
import { Layout } from '../shared/ui/layout/Layout';
import { ROUTES } from './routes';

const ShowsPage = lazy(() => import('../pages/shows').then((m) => ({ default: m.ShowsPage })));
const ShowPage = lazy(() => import('../pages/show').then((m) => ({ default: m.ShowPage })));
const TermsConditionsPage = lazy(() =>
  import('../pages/terms').then((m) => ({ default: m.TermsConditionsPage }))
);
const PrivacyPage = lazy(() =>
  import('../pages/privacy').then((m) => ({ default: m.PrivacyPage }))
);

export const router = createBrowserRouter([
  // Pages with Header and Footer
  {
    element: <Layout />,
    children: [
      {
        path: ROUTES.SHOWS,
        element: (
          <Suspense fallback={<PageLoading />}>
            <ShowsPage />
          </Suspense>
        ),
      },
      {
        path: '/show/:id',
        element: (
          <Suspense fallback={<PageLoading />}>
            <ShowPage />
          </Suspense>
        ),
      },
    ],
  },

  // Pages without Header and Footer
  {
    element: <BlankLayout />,
    children: [
      {
        path: ROUTES.TERMS_AND_CONDITIONS,
        element: (
          <Suspense fallback={<PageLoading />}>
            <TermsConditionsPage />
          </Suspense>
        ),
      },
      {
        path: ROUTES.PRIVACY_POLICY,
        element: (
          <Suspense fallback={<PageLoading />}>
            <PrivacyPage />
          </Suspense>
        ),
      },
    ],
  },
]);
