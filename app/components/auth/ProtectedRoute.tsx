import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';

import LoadingScreen from '../layout/LoadingScreen';
import type { User } from '../../types/user';

interface ProtectedRouteProps {
  isCheckingSession: boolean;
  currentUser: User | null;
  children: ReactNode;
}

export default function ProtectedRoute({
  isCheckingSession,
  currentUser,
  children,
}: ProtectedRouteProps) {
  if (isCheckingSession) {
    return <LoadingScreen message='Checking session...' />;
  }

  if (!currentUser) {
    return <Navigate to='/auth' replace />;
  }

  return children;
}
