import {Navigate, Outlet, useLocation} from 'react-router';
import {useAuth} from './AuthContext';

export default function ProtectedRoute() {
    const {user, isLoading} = useAuth();
    const location = useLocation();

    if(isLoading) return <p role="status"> Loading...</p>;
    if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
   
    return <Outlet />;
}