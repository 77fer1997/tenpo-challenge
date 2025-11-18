import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStorage } from '@shared/hooks/useAuthStorage';
import { PublicRoutes } from '@shared/models/routes.model';

const ProtectedRoute = () => {
    const authStorage = useAuthStorage();
    const { isAuthenticated } = authStorage.getAuthState();

    if (!isAuthenticated) {
        return <Navigate to={PublicRoutes.LOGIN} replace />;
    }

    return <Outlet />
}
export default ProtectedRoute;

