import { createContext, useContext } from 'react';

import type { User } from '../types/user';

export interface CurrentUserContextValue {
  currentUser: User | null;
  isCheckingSession: boolean;
  setCurrentUser: (user: User | null) => void;
  refreshCurrentUser: () => Promise<void>;
}

export const CurrentUserContext = createContext<CurrentUserContextValue | null>(
  null
);

export function useCurrentUser(): CurrentUserContextValue {
  const context = useContext(CurrentUserContext);

  if (!context) {
    throw new Error(
      'useCurrentUser must be used within a CurrentUserProvider.'
    );
  }

  return context;
}
