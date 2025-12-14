import { createBrowserRouter } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { Loader, Spinner } from '@chakra-ui/react';

import PublicLayout from '../layouts/public/PublicLayout';
import AppLayout from '../layouts/app/AppLayout';

import { ErrorBoundary } from '@/shared/ui/error-boundary';

const AuthLoginPage = lazy(() => import('@/pages/AuthLoginPage'));
const PetsPage = lazy(() => import('@/pages/PetsPage'));
const ForumPage = lazy(() => import('@/pages/ForumPage'));
const AuthRegisterPage = lazy(() => import('@/pages/AuthRegisterPage'));
const AdminPage = lazy(() => import('@/pages/AdminPage'));
const ManagerPage = lazy(() => import('@/pages/ManagerPage'));
const DoctorsPage = lazy(() => import('@/pages/DoctorsPage'));

export const MainRoutes = createBrowserRouter([
  {
    element: <PublicLayout />,
    errorElement: <ErrorBoundary />,
    children: [
      {
        path: '/',
        element: (
          <Suspense fallback={<Spinner />}>
            <PetsPage />{' '}
          </Suspense>
        ),
      }, // Спинер отображается на элементе который подгружается
      {
        path: '/auth/login',
        element: (
          <Suspense fallback={<Spinner />}>
            <AuthLoginPage />{' '}
          </Suspense>
        ),
      },
      {
        path: '/auth/register',
        element: (
          <Suspense fallback={<Spinner />}>
            <AuthRegisterPage />{' '}
          </Suspense>
        ),
      },
      {
        path: '/forum',
        element: (
          <Suspense fallback={<Spinner />}>
            <ForumPage />{' '}
          </Suspense>
        ),
      },
    ],
  },
  {
    element: <AppLayout />,
    errorElement: <ErrorBoundary />,
    children: [
      {
        path: '/client',
        element: (
          <Suspense fallback={<Loader />}>
            <PetsPage />{' '}
          </Suspense>
        ),
      }, // Лоадер отображается по середине экрана (тот же спинер по UI)
      {
        path: '/doctor',
        element: (
          <Suspense fallback={<Loader />}>
            <DoctorsPage />{' '}
          </Suspense>
        ),
      },
      {
        path: '/admin',
        element: (
          <Suspense fallback={<Loader />}>
            <AdminPage />{' '}
          </Suspense>
        ),
      },
      {
        path: '/manager',
        element: (
          <Suspense fallback={<Loader />}>
            <ManagerPage />{' '}
          </Suspense>
        ),
      },
    ],
  },
]);
