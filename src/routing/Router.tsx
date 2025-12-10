import { RouteObject, useRoutes } from 'react-router-dom';

import { ErrorElement } from '~/components';
import { ProtectedRoute } from '~/routing/ProtectedRoute';
import { IRoute, routes } from '~/routing/routes';

function transformRoutes(routes: IRoute[]): RouteObject[] {
  return routes.map((route) => {
    const { authRequired, children, errorElement, ...otherProps } = route;

    if (authRequired) {
      return {
        path: route.path,
        element: <ProtectedRoute />,
        children: [
          {
            children: children ? transformRoutes(children) : undefined,
            ...otherProps,
          },
        ],
        errorElement: errorElement ?? <ErrorElement />,
      };
    }

    return {
      children: children ? transformRoutes(children) : undefined,
      errorElement: errorElement ?? <ErrorElement />,
      ...otherProps,
    };
  }) as RouteObject[];
}

const transformedRoutes = transformRoutes(routes);

const AppRouter = () => {
  return useRoutes(transformedRoutes);
};

export { AppRouter };
