import { useState } from 'react';

import Login from '../components/auth/Login';
import Register from '../components/auth/Register';
import Header from '../components/layout/Header';

type AuthMode = 'login' | 'register';

export default function Auth() {
  const [authMode, setAuthMode] = useState<AuthMode>('login');

  return (
    <div className='d-flex flex-column min-dvh-100'>
      <Header currentUser={null} />

      <main className='d-flex justify-content-center align-items-center flex-grow-1'>
        {authMode === 'login' ? (
          <Login onSwitchToRegister={() => setAuthMode('register')} />
        ) : (
          <Register onSwitchToLogin={() => setAuthMode('login')} />
        )}
      </main>
    </div>
  );
}
