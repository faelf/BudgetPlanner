import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

import Toast from '../components/messages/Toast';
import type { ToastOptions } from './toastContext';
import { ToastContext } from './toastContext';

const DEFAULT_TOAST_DURATION_MS = 5000;

interface ActiveToast extends ToastOptions {
  id: number;
}

interface ToastProviderProps {
  children: ReactNode;
}

export default function ToastProvider({ children }: ToastProviderProps) {
  const [activeToasts, setActiveToasts] = useState<ActiveToast[]>([]);
  const nextToastIdRef = useRef(1);
  const timeoutIdsRef = useRef<Map<number, number>>(new Map());

  const dismissToast = useCallback((toastId: number) => {
    const existingTimeoutId = timeoutIdsRef.current.get(toastId);

    if (existingTimeoutId !== undefined) {
      window.clearTimeout(existingTimeoutId);
      timeoutIdsRef.current.delete(toastId);
    }

    setActiveToasts((previousToasts) =>
      previousToasts.filter((toast) => toast.id !== toastId)
    );
  }, []);

  const showToast = useCallback(
    (options: ToastOptions) => {
      const toastId = nextToastIdRef.current++;
      const durationMs = options.durationMs ?? DEFAULT_TOAST_DURATION_MS;

      setActiveToasts((previousToasts) => [
        ...previousToasts,
        { id: toastId, ...options },
      ]);

      if (durationMs > 0) {
        const timeoutId = window.setTimeout(() => {
          dismissToast(toastId);
        }, durationMs);

        timeoutIdsRef.current.set(toastId, timeoutId);
      }
    },
    [dismissToast]
  );

  useEffect(() => {
    const activeTimers = timeoutIdsRef.current;

    return () => {
      activeTimers.forEach((timeoutId) => window.clearTimeout(timeoutId));
      activeTimers.clear();
    };
  }, []);

  return (
    <ToastContext.Provider value={{ showToast, dismissToast }}>
      {children}

      <div className='toast-container position-fixed bottom-0 end-0 p-3'>
        {activeToasts.map((toast) => (
          <Toast
            key={toast.id}
            title={toast.title}
            message={toast.message}
            lapsed={toast.lapsed}
            themeVariant={toast.themeVariant}
            onClose={() => dismissToast(toast.id)}
          />
        ))}
      </div>
    </ToastContext.Provider>
  );
}
