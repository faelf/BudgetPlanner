import { createContext, useContext } from 'react';

import type { ToastThemeVariant } from '../components/messages/Toast';

export interface ToastOptions {
  title: string;
  message: string;
  lapsed?: string;
  themeVariant?: ToastThemeVariant;
  durationMs?: number;
}

export interface ToastContextValue {
  showToast: (options: ToastOptions) => void;
  dismissToast: (toastId: number) => void;
}

export const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error('useToast must be used within a ToastProvider.');
  }

  return context;
}
