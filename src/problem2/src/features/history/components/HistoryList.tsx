import { useState } from "react";
import { Trash2 } from "lucide-react";
import { useHistory } from "../hooks/useHistory";
import { HistoryItem } from "./HistoryItem";
import { HistoryEmpty } from "./HistoryEmpty";
import { ClearHistoryDialog } from "./ClearHistoryDialog";
import { Button } from "../../../shared/components/Button";

export function HistoryList() {
  const { records, totalCount, deleteRecord, clearAll } = useHistory();
  const [showClearDialog, setShowClearDialog] = useState(false);

  if (totalCount === 0) {
    return <HistoryEmpty />;
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {totalCount} conversion{totalCount !== 1 ? "s" : ""}
        </p>
        <Button
          variant="ghost"
          onClick={() => setShowClearDialog(true)}
          className="text-sm text-red-500 hover:text-red-600"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Clear All
        </Button>
      </div>

      <div className="space-y-1 max-h-96 overflow-y-auto">
        {records.map((record) => (
          <HistoryItem
            key={record.id}
            record={record}
            onDelete={deleteRecord}
          />
        ))}
      </div>

      <ClearHistoryDialog
        open={showClearDialog}
        onConfirm={() => {
          clearAll();
          setShowClearDialog(false);
        }}
        onCancel={() => setShowClearDialog(false)}
      />
    </div>
  );
}
