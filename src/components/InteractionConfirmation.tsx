"use client";

import { useEffect, useRef } from "react";
import { AlertTriangle } from "lucide-react";

type InteractionConfirmationProps = {
  cancelLabel: string;
  confirmLabel: string;
  description: string;
  error?: string | null;
  isSubmitting?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
  title: string;
};

export function InteractionConfirmation({
  cancelLabel,
  confirmLabel,
  description,
  error,
  isSubmitting = false,
  onCancel,
  onConfirm,
  title
}: InteractionConfirmationProps) {
  const cancelRef = useRef<HTMLButtonElement>(null);
  const confirmRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  useEffect(() => {
    if (!isSubmitting) {
      cancelRef.current?.focus();
    }
  }, [isSubmitting]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === "Tab") {
      if (event.shiftKey && document.activeElement === cancelRef.current) {
        event.preventDefault();
        confirmRef.current?.focus();
      } else if (!event.shiftKey && document.activeElement === confirmRef.current) {
        event.preventDefault();
        cancelRef.current?.focus();
      }
    }
  };

  return (
    <dialog
      aria-busy={isSubmitting}
      aria-describedby="interaction-confirmation-description"
      aria-labelledby="interaction-confirmation-title"
      className="interaction-confirmation"
      data-interaction-confirmation
      onKeyDown={handleKeyDown}
      onCancel={(event) => {
        event.preventDefault();
        if (!isSubmitting) {
          onCancel();
        }
      }}
      ref={dialogRef}
      role="alertdialog"
    >
      <AlertTriangle aria-hidden="true" focusable={false} />
      <div className="interaction-confirmation-copy">
        <strong id="interaction-confirmation-title">{title}</strong>
        <p id="interaction-confirmation-description">{description}</p>
      </div>
      {error && !isSubmitting ? <p className="room-error" role="alert">{error}</p> : null}
      <div className="interaction-confirmation-actions">
        <button className="mode-pill" disabled={isSubmitting} onClick={onCancel} ref={cancelRef} type="button">
          {cancelLabel}
        </button>
        <button className="mode-pill danger" disabled={isSubmitting} onClick={onConfirm} ref={confirmRef} type="button">
          {confirmLabel}
        </button>
      </div>
    </dialog>
  );
}
