import { CircleAlert, CircleCheck, Info } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type ToastThemeVariant = 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info';

const toastIcon: Record<ToastThemeVariant, LucideIcon> = {
  success: CircleCheck,
  danger: CircleAlert,
  warning: CircleAlert,
  info: Info,
  primary: Info,
  secondary: Info,
};

export interface ToastProps {
  title: string;
  message: string;
  lapsed?: string;
  themeVariant?: ToastThemeVariant;
  onClose?: () => void;
}

export default function Toast({ title, message, lapsed, themeVariant, onClose }: ToastProps) {
  const toastClassName = themeVariant ? `toast show theme-${themeVariant}` : 'toast show';
  const ToastIcon = themeVariant ? toastIcon[themeVariant] : Info;

  return (
    <div className={toastClassName} role='alert' aria-live='assertive' aria-atomic='true'>
      <div className='toast-header'>
        <ToastIcon size='1em' className='me-2' aria-hidden='true' />
        <strong className='me-auto'>{title}</strong>
        {lapsed && <small>{lapsed}</small>}
        <button type='button' className='btn-close' data-bs-dismiss='toast' aria-label='Close' onClick={onClose}></button>
      </div>
      <div className='toast-body'>{message}</div>
    </div>
  );
}
