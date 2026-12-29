import { useLayoutEffect, useRef, type ReactNode } from 'react';

export function Dialog({
  labelledBy,
  className,
  onCancel,
  children,
}: {
  labelledBy: string;
  className: string;
  onCancel: () => void;
  children: ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => {
      dialog?.close();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={labelledBy}
      onCancel={(event) => {
        event.preventDefault();
        onCancel();
      }}
      className={className}
    >
      {children}
    </dialog>
  );
}
