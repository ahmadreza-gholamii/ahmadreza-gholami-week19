/* eslint-disable react/prop-types */
import { useEffect, useRef } from "react";
import { FiAlertTriangle, FiX } from "react-icons/fi";
import Button from "./Button";
import { useLanguage } from "../../context/LanguageContext";

function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
  isPending = false,
}) {
  const confirmRef = useRef(null);
  const { t } = useLanguage();
  const resolvedConfirmLabel = confirmLabel ?? t("dialog.confirm");
  const resolvedCancelLabel = cancelLabel ?? t("dialog.cancel");

  useEffect(() => {
    if (open) confirmRef.current?.focus();
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4"
      role="presentation"
    >
      <button
        type="button"
        className="absolute inset-0 bg-slate-950/35 backdrop-blur-sm"
        onClick={onCancel}
        aria-label={resolvedCancelLabel}
      />
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        aria-describedby="confirm-description"
        className="relative w-full max-w-md rounded-[var(--radius-lg)] border border-[var(--color-border)] app-surface p-6 shadow-[var(--shadow-md)]"
      >
        <button
          type="button"
          onClick={onCancel}
          className="absolute end-4 top-4 rounded-lg p-2 app-muted-text hover:bg-[var(--color-surface-muted)]"
          aria-label={resolvedCancelLabel}
        >
          <FiX size={18} />
        </button>
        <div className="flex size-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
          <FiAlertTriangle size={22} />
        </div>
        <h2 id="confirm-title" className="mt-5 text-lg font-bold app-text">
          {title}
        </h2>
        <p id="confirm-description" className="mt-2 text-sm app-muted-text">
          {description}
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button type="button" variant="secondary" onClick={onCancel}>
            {resolvedCancelLabel}
          </Button>
          <Button
            ref={confirmRef}
            type="button"
            variant="danger"
            onClick={onConfirm}
            disabled={isPending}
          >
            {isPending ? t("dialog.deleting") : resolvedConfirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDialog;
