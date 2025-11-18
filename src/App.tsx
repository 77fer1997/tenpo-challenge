import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import ProtectedRoute from '@components/ProtectedRoute';
import PublicRoute from '@components/PublicRoute';
import { PublicRoutes, PrivateRoutes } from '@shared/models/routes.model';

// Lazy loading de páginas
const Login = lazy(() => import('@pages/public/Login/Login'));
const Home = lazy(() => import('@pages/private/Home/Home'));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div>Cargando...</div>}>
        <Routes>
          <Route element={<PublicRoute />}>
            <Route path="/" element={<Navigate to={PrivateRoutes.HOME} />} />
            <Route path={PublicRoutes.LOGIN} element={<Login />} />
          </Route>

          <Route element={<ProtectedRoute />} >
            <Route path={PrivateRoutes.HOME} element={<Home />} />
          </Route>

          <Route path="*" element={<div>NOT FOUND</div>} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
