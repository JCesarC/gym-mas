import { useId, type ReactNode } from 'react';
import { Button } from './Button';
import { Dialog } from './Dialog';

export function ConfirmDialog({
  title,
  children,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
}: {
  title: string;
  children: ReactNode;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const titleId = useId();

  return (
    <Dialog
      labelledBy={titleId}
      className="m-auto w-[calc(100%-2.5rem)] max-w-sm rounded-3xl bg-surface p-5 text-content backdrop:bg-black/50"
      onCancel={onCancel}
    >
      <div className="flex flex-col gap-4">
        <h2 id={titleId} className="text-lg font-semibold break-words">
          {title}
        </h2>
        {children}
        <div className="flex gap-3">
          <Button className="flex-1" onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button className="flex-1" variant="primary" onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
