import { useCallback, useEffect, useState } from 'react';
import type { ReactNode } from 'react';

import { fetchCurrentUser } from '../services/authApi';
import type { User } from '../types/user';
import { CurrentUserContext } from './currentUserContext';

interface CurrentUserProviderProps {
  children: ReactNode;
}

export default function CurrentUserProvider({ children, }: CurrentUserProviderProps) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isCheckingSession, setIsCheckingSession] = useState(true);

  const refreshCurrentUser = useCallback(async () => {
    try {
      const authenticatedUser = await fetchCurrentUser();
      setCurrentUser(authenticatedUser);
    } catch {
      // Server unreachable: treat the visitor as unauthenticated.
      setCurrentUser(null);
    } finally {
      setIsCheckingSession(false);
    }
  }, []);

  useEffect(() => {
    let isCancelled = false;

    async function loadInitialSession() {
      try {
        const authenticatedUser = await fetchCurrentUser();

        if (!isCancelled) {
          setCurrentUser(authenticatedUser);
        }
      } catch {
        // Server unreachable: treat the visitor as unauthenticated.
      } finally {
        if (!isCancelled) {
          setIsCheckingSession(false);
        }
      }
    }

    loadInitialSession();

    return () => {
      isCancelled = true;
    };
  }, []);

  return (
    <CurrentUserContext.Provider
      value={{
        currentUser,
        isCheckingSession,
        setCurrentUser,
        refreshCurrentUser,
      }}
    >
      {children}
    </CurrentUserContext.Provider>
  );
}
