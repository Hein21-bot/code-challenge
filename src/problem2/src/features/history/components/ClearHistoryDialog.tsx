import { useEffect, useRef } from "react";
import { AlertTriangle } from "lucide-react";
import { Button } from "../../../shared/components/Button";

interface ClearHistoryDialogProps {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ClearHistoryDialog({
  open,
  onConfirm,
  onCancel,
}: ClearHistoryDialogProps) {
  const cancelRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    cancelRef.current?.focus();
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="clear-dialog-title"
      aria-describedby="clear-dialog-desc"
    >
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onCancel}
        aria-hidden="true"
      />

      <div className="relative bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-sm w-full shadow-2xl border border-gray-200 dark:border-gray-700">
        <div className="flex flex-col items-center text-center gap-4">
          <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
            <AlertTriangle className="w-6 h-6 text-red-500" />
          </div>

          <div>
            <h3 id="clear-dialog-title" className="text-lg font-semibold">
              Clear All History?
            </h3>
            <p
              id="clear-dialog-desc"
              className="text-sm text-gray-500 dark:text-gray-400 mt-1"
            >
              This action cannot be undone. All conversion records will be
              permanently deleted.
            </p>
          </div>

          <div className="flex gap-3 w-full mt-2">
            <Button
              ref={cancelRef}
              variant="ghost"
              onClick={onCancel}
              className="flex-1"
            >
              Cancel
            </Button>
            <button
              onClick={onConfirm}
              className="flex-1 py-2 px-4 bg-red-500 hover:bg-red-600 text-white rounded-xl font-semibold transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-400/50"
            >
              Clear All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
