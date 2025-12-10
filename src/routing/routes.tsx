import { lazy } from 'react';
import { Navigate, RouteObject } from 'react-router-dom';

export interface IRoute extends Omit<RouteObject, 'children'> {
  children?: IRoute[];
  authRequired?: boolean;
}

export const NavRoutes = {
  HOME: '/',
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  FORGOT_PASSWORD: '/auth/forgot-password',
  RESET_PASSWORD: '/auth/reset-password',
  VERIFY_EMAIL: '/auth/verify-email',
  toLoginWithRedirect: (path: string) => `/auth/login?redirect=${encodeURIComponent(path)}`,
};

export const routes: IRoute[] = [
  {
    path: NavRoutes.HOME,
    Component: lazy(() => import('~/layouts/Main')),
    children: [
      {
        index: true,
        Component: lazy(() => import('~/modules/Main/pages/Home')),
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to={NavRoutes.HOME} replace />,
  },
];
