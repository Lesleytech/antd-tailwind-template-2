import { Navigate, Outlet, useLocation } from 'react-router-dom';

import { useAuthUser } from '~/hooks';
import { NavRoutes } from '~/routing/routes';

const ProtectedRoute = () => {
  const authUser = useAuthUser();
  const location = useLocation();

  if (!authUser) {
    return (
      <Navigate
        to={NavRoutes.toLoginWithRedirect(`${location.pathname}${location.search}`)}
        replace
      />
    );
  }

  return <Outlet />;
};

export { ProtectedRoute };
