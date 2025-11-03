import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import PageLoading from '../features/loading/PageLoading';
import { BlankLayout } from '../widgets/layout/BlankLayout';
import { Layout } from '../widgets/layout/Layout';
import { ROUTES } from './routes';

const ProductsPage = lazy(() =>
  import('../pages/products').then((m) => ({ default: m.ProductsPage }))
);
const ProductPage = lazy(() =>
  import('../pages/product').then((m) => ({ default: m.ProductPage }))
);
const TermsConditionsPage = lazy(() =>
  import('../pages/terms').then((m) => ({ default: m.TermsConditionsPage }))
);

export const router = createBrowserRouter([
  // Pages with Header and Footer
  {
    element: <Layout />,
    children: [
      {
        path: ROUTES.PRODUCTS,
        element: (
          <Suspense fallback={<PageLoading />}>
            <ProductsPage />
          </Suspense>
        ),
      },
      {
        path: '/product/:id',
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <ProductPage />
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
          <Suspense fallback={<div>Loading...</div>}>
            <TermsConditionsPage />
          </Suspense>
        ),
      },
    ],
  },
]);
