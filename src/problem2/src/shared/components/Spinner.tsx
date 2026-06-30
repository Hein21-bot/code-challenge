import { Loader2 } from "lucide-react";

export function Spinner({ className = "w-8 h-8" }: { className?: string }) {
  return <Loader2 className={`animate-spin text-primary ${className}`} />;
}
