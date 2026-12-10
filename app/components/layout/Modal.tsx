import type { ReactNode } from 'react';

interface ModalProps {
  dialogId: string;
  themeVariant: string;
  triggerLabel: ReactNode;
  title: string;
  message: string;
  footerActions: ReactNode;
}

export default function Modal({ dialogId, themeVariant, triggerLabel, title, message, footerActions }: ModalProps) {
  return (
    <>
      <button
        type='button'
        className={`btn-text theme-${themeVariant}`}
        data-bs-toggle='dialog'
        data-bs-target={`#${dialogId}`}
        data-bs-backdrop='static'
      >
        {triggerLabel}
      </button>

      <dialog className='dialog dialog-slide-down' id={dialogId}>
        <div className='dialog-header'>
          <h1 className='dialog-title'>{title}</h1>
          <button type='button' className='btn-close' data-bs-dismiss='dialog' aria-label='Close'></button>
        </div>

        <div className='dialog-body'>
          <p>{message}</p>
        </div>

        <div className='dialog-footer'>
          <button type='button' className='theme-secondary btn-outline' data-bs-dismiss='dialog'>
            Cancel
          </button>
          {footerActions}
        </div>
      </dialog>
    </>
  );
}
