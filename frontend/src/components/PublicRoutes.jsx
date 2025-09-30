import React, { useContext } from 'react'
import { Navigate} from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
const PublicRoutes = ({children}) => {
    const {user}=useAuth();
 if (user) return <Navigate to="/" replace />;

  return children;
  
}

export default PublicRoutes
