import { Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

const ProtectedRoute = ({ children }) => {
    const { user } = useAuth();
    
    if (!user) {
        // Agar foydalanuvchi login qilmagan bo'lsa, Login sahifasiga haydaymiz
        return <Navigate to="/login" replace />;
    }
    return children;
};
export default ProtectedRoute;