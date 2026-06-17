import { CheckCircle2, Timer } from "lucide-react";

interface StatusBadgeProps {
  status: string;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const isConfirmed = status === "Confirmed";
  return (
    <div className={`flex items-center gap-1.5 px-4 py-2 rounded-full border text-[10px] font-black uppercase tracking-wider backdrop-blur-md shadow-sm ${
      isConfirmed ? "bg-emerald-500/90 text-white border-emerald-400" : "bg-amber-400/90 text-slate-900 border-amber-300"
    }`}>
      {isConfirmed ? <CheckCircle2 size={12} /> : <Timer size={12} />}
      {status}
    </div>
  );
}
