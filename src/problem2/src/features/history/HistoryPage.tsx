import { Card } from "../../shared/components/Card";
import { HistoryList } from "./components/HistoryList";

export function HistoryPage() {
  return (
    <div className="w-full max-w-lg mx-auto">
      <Card>
        <h1 className="text-xl font-bold mb-6 text-center">
          Conversion History
        </h1>
        <HistoryList />
      </Card>
    </div>
  );
}
