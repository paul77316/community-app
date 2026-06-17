import { Inbox } from "lucide-react";

interface EmptyStateProps {
  message: string;
  onReset?: () => void;
  resetLabel?: string;
}

export default function EmptyState({ message, onReset, resetLabel }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-slate-400">
      <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-300 mb-4">
        <Inbox size={32} />
      </div>
      <p className="text-sm font-medium tracking-tight">{message}</p>
      {onReset && (
        <button
          onClick={onReset}
          className="mt-4 text-xs font-bold text-slate-900 underline underline-offset-4"
        >
          {resetLabel ?? "Clear all filters"}
        </button>
      )}
    </div>
  );
}
