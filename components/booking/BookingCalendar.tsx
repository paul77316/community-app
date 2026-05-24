"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { format, addMonths, subMonths, startOfMonth, endOfMonth, startOfWeek, endOfWeek, isSameDay, addDays } from "date-fns";

export default function BookingCalendar({ selected, onSelect }: { selected?: Date; onSelect: (d: Date) => void }) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const renderHeader = () => (
    <div className="flex items-center justify-between mb-4 px-2">
      <span className="text-sm font-bold text-slate-900">{format(currentMonth, "MMMM yyyy")}</span>
      <div className="flex gap-1">
        <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))} className="p-1 hover:bg-slate-100 rounded-lg"><ChevronLeft size={16} /></button>
        <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} className="p-1 hover:bg-slate-100 rounded-lg"><ChevronRight size={16} /></button>
      </div>
    </div>
  );

  const renderDays = () => {
    const days = [];
    const startDate = startOfWeek(startOfMonth(currentMonth));
    const endDate = endOfWeek(endOfMonth(currentMonth));
    let day = startDate;

    while (day <= endDate) {
      const cloneDay = day;
      days.push(
        <button
          key={day.toString()}
          onClick={() => onSelect(cloneDay)}
          className={`aspect-square text-[11px] font-medium flex items-center justify-center rounded-lg transition-all ${
            !isSameDay(day, currentMonth) ? "text-slate-200" : 
            selected && isSameDay(day, selected) ? "bg-slate-900 text-white" : "hover:bg-slate-50 text-slate-600"
          }`}
        >
          {format(day, "d")}
        </button>
      );
      day = addDays(day, 1);
    }
    return <div className="grid grid-cols-7 gap-1">{days}</div>;
  };

  return (
    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
      {renderHeader()}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map(d => (
          <div key={d} className="text-[10px] font-black text-slate-300 uppercase text-center">{d}</div>
        ))}
      </div>
      {renderDays()}
    </div>
  );
}