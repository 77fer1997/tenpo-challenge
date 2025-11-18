import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStorage } from '@shared/hooks/useAuthStorage';
import { PrivateRoutes } from '@shared/models/routes.model';

const PublicRoute = () => {
    const authStorage = useAuthStorage();
    const { isAuthenticated } = authStorage.getAuthState();

    if (isAuthenticated) {
        return <Navigate to={PrivateRoutes.HOME} replace />;
    }

    return <Outlet />;
};

export default PublicRoute;
