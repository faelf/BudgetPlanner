export type ToastThemeVariant = | 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info';

const toastIcon: Record<ToastThemeVariant, string> = {
  success: 'bi bi-check-circle',
  danger: 'bi bi-exclamation-circle',
  warning: 'bi bi-exclamation-circle',
  info: 'bi bi-info-circle',
  primary: 'bi bi-info-circle',
  secondary: 'bi bi-info-circle',
};

export interface ToastProps {
  title: string;
  message: string;
  lapsed?: string;
  themeVariant?: ToastThemeVariant;
  onClose?: () => void;
}

export default function Toast({ title, message, lapsed, themeVariant, onClose, }: ToastProps) {
  const toastClassName = themeVariant
    ? `toast show theme-${themeVariant}`
    : 'toast show';
  const iconClassName = themeVariant
    ? toastIcon[themeVariant]
    : 'bi bi-info-circle';

  return (
    <div className={toastClassName} role='alert' aria-live='assertive' aria-atomic='true'>
      <div className='toast-header'>
        <i className={`${iconClassName} me-2`} aria-hidden='true'></i>
        <strong className='me-auto'>{title}</strong>
        {lapsed && <small>{lapsed}</small>}
        <button type='button' className='btn-close' data-bs-dismiss='toast' aria-label='Close' onClick={onClose}></button>
      </div>
      <div className='toast-body'>{message}</div>
    </div>
  );
}
