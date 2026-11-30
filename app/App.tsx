import { Route, Routes } from 'react-router-dom';

import ProtectedRoute from './components/auth/ProtectedRoute';
import ErrorScreen from './components/layout/ErrorScreen';
import Header from './components/layout/Header';
import CurrentUserProvider from './context/CurrentUserProvider';
import { useCurrentUser } from './context/currentUserContext';
import ToastProvider from './context/ToastProvider';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import UserDetails from './pages/UserDetails';
import Users from './pages/Users';

function AuthenticatedLayout() {
  const { currentUser, isCheckingSession } = useCurrentUser();

  return (
    <>
      <Header currentUser={currentUser} />
      <ProtectedRoute
        isCheckingSession={isCheckingSession}
        currentUser={currentUser}
      >
        <Routes>
          <Route path='/' element={<Dashboard />} />
          <Route path='dashboard' element={<Dashboard />} />
          <Route path='users' element={<Users />} />
          <Route path='profile' element={<Profile />} />
          <Route path='users/:userId' element={<UserDetails />} />
          <Route
            path='*'
            element={
              <ErrorScreen
                title='Page not found'
                message='The page you are looking for does not exist.'
              />
            }
          />
        </Routes>
      </ProtectedRoute>
    </>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <Routes>
        <Route path='/auth' element={<Auth />} />
        <Route
          path='/*'
          element={
            <CurrentUserProvider>
              <AuthenticatedLayout />
            </CurrentUserProvider>
          }
        />
      </Routes>
    </ToastProvider>
  );
}
