"use client";

import { useState, use } from "react";
import { 
  ChevronLeft, 
  MapPin, 
  Star, 
  Clock, 
  Info, 
  CheckCircle2, 
  Loader2, 
  Calendar as CalendarIcon,
  CreditCard, 
  ShieldCheck, 
  Users, 
  Zap 
} from "lucide-react";
import { useRouter } from "next/navigation";
import { COURTS } from "../page";

type Params = Promise<{ id: string }>;

export default function CourtDetailPage({ params }: { params: Params }) {
  const router = useRouter();
  const { id } = use(params);
  
  const court = COURTS.find((c) => String(c.id) === id);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [bookingError, setBookingError] = useState<string | null>(null);

  const times = [
    { time: "08:00 AM", available: true },
    { time: "10:00 AM", available: true },
    { time: "12:00 PM", available: false },
    { time: "02:00 PM", available: true },
    { time: "04:00 PM", available: true },
    { time: "06:00 PM", available: false },
  ];

  const handleCompleteReservation = async () => {
    if (!selectedTime) return;

    setStatus("loading");
    setBookingError(null);

    try {
      // Simulate an API delay (2 seconds)
      await new Promise((resolve) => setTimeout(resolve, 2000));

      setStatus("success");
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Reservation failed. Please try again.";
      setBookingError(message);
      setStatus("error");
    }
  };

  if (!court) return <div className="p-20 text-center font-bold">Court not found</div>;

  // --- 1. SUCCESS VIEW (What shows after booking) ---
  if (status === "success") {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-6 animate-in fade-in zoom-in duration-500">
        <div className="max-w-md w-full text-center space-y-8">
          <div className="relative inline-block">
             <div className="w-24 h-24 bg-[#BDFF00] rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-[#BDFF00]/40">
                <CheckCircle2 size={48} className="text-slate-900" />
             </div>
             <div className="absolute -top-2 -right-2 bg-slate-900 text-[#BDFF00] text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-tighter">Confirmed</div>
          </div>

          <div className="space-y-2">
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">You're all set!</h2>
            <p className="text-slate-500 font-medium italic">Confirmation sent to your email.</p>
          </div>
          
          <div className="bg-slate-50 rounded-[2rem] p-8 text-left border border-slate-100 space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-slate-200/60">
                <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">Court</span>
                <span className="font-black text-slate-900">{court.name}</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-slate-200/60">
                <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">Date</span>
                <span className="font-black text-slate-900">May 20, 2026</span>
            </div>
            <div className="flex justify-between items-center">
                <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">Time Slot</span>
                <span className="font-black text-slate-900 bg-slate-900 text-white px-3 py-1 rounded-lg text-xs">{selectedTime}</span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <button 
                onClick={() => router.push("/user/my-bookings")}
                className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-slate-800 transition-all shadow-lg"
            >
                View My Bookings
            </button>
            <button 
                onClick={() => setStatus("idle")}
                className="text-slate-400 text-xs font-bold uppercase tracking-widest hover:text-slate-600 transition-colors"
            >
                Book another court
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- 2. MAIN BOOKING VIEW ---
  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 py-8 flex items-center gap-4">
        <button onClick={() => router.back()} className="p-3 bg-white rounded-2xl border border-slate-200 hover:border-slate-400 transition-all">
            <ChevronLeft size={20} />
        </button>
        <div>
            <h1 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em]">Booking Portal</h1>
            <p className="text-xl font-bold text-slate-900">Secure your spot</p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column (Details) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="relative aspect-video rounded-[3rem] overflow-hidden shadow-2xl">
            <img src={court.image} alt={court.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute bottom-8 left-8 text-white">
                <h2 className="text-4xl font-black mb-2">{court.name}</h2>
                <div className="flex items-center gap-2 opacity-80"><MapPin size={18} /> {court.location}</div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
             <Highlight icon={<ShieldCheck size={20}/>} title="Insured" />
             <Highlight icon={<Users size={20}/>} title="Social" />
             <Highlight icon={<Clock size={20}/>} title="24/7 Access" />
          </div>
        </div>

        {/* Right Column (The Action Widget) */}
        <div className="lg:col-span-4">
          <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/50 sticky top-10 space-y-8">
            
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-1">
                    <Star size={16} className="fill-[#BDFF00] text-[#BDFF00]" />
                    <span className="font-black text-slate-900">{court.rating}</span>
                </div>
                <div className="text-right">
                    <span className="text-3xl font-black text-slate-900">${court.price}</span>
                    <span className="text-slate-400 text-xs font-bold uppercase ml-1">/hr</span>
                </div>
            </div>

            {/* Time Selector */}
            <div className="space-y-4">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                <CalendarIcon size={14} /> Available Slots
              </label>
              <div className="grid grid-cols-2 gap-3">
                {times.map((slot) => (
                  <button
                    key={slot.time}
                    disabled={!slot.available || status === "loading"}
                    onClick={() => setSelectedTime(slot.time)}
                    className={`py-4 rounded-2xl text-[11px] font-black transition-all border-2 ${
                      !slot.available ? "bg-slate-50 text-slate-300 border-transparent cursor-not-allowed" :
                      selectedTime === slot.time 
                      ? "bg-slate-900 text-white border-slate-900 shadow-lg scale-105" 
                      : "bg-white text-slate-600 border-slate-100 hover:border-slate-900"
                    }`}
                  >
                    {slot.time}
                  </button>
                ))}
              </div>
            </div>

            {/* THE BUTTON */}
            <div className="pt-4 space-y-4">
                <button 
                    onClick={handleCompleteReservation}
                    disabled={!selectedTime || status === "loading"}
                    className="group w-full bg-[#BDFF00] disabled:bg-slate-100 disabled:text-slate-300 text-slate-900 py-6 rounded-[2rem] font-black text-xs uppercase tracking-[0.25em] flex items-center justify-center gap-3 transition-all hover:shadow-xl hover:shadow-[#BDFF00]/30 active:scale-95 overflow-hidden relative"
                >
                    {status === "loading" ? (
                        <>
                            <Loader2 className="animate-spin" size={18} />
                            <span>Processing...</span>
                        </>
                    ) : (
                        <>
                            <span>Complete Reservation</span>
                            <Zap size={16} className="fill-slate-900 group-hover:scale-125 transition-transform" />
                        </>
                    )}
                </button>

                {bookingError && (
                  <p className="text-red-500 text-xs font-semibold text-center">{bookingError}</p>
                )}

                <div className="flex items-center justify-center gap-4 text-slate-300">
                   <div className="h-[1px] flex-1 bg-slate-100" />
                   <CreditCard size={16} />
                   <div className="h-[1px] flex-1 bg-slate-100" />
                </div>

                <p className="text-[10px] text-center text-slate-400 font-medium px-4 leading-relaxed">
                    By clicking complete, you agree to our 1-hour minimum play policy and court etiquette guidelines.
                </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// Helper
function Highlight({ icon, title }: { icon: any, title: string }) {
    return (
        <div className="bg-white p-4 rounded-3xl border border-slate-100 flex flex-col items-center justify-center gap-2 shadow-sm">
            <div className="text-slate-300">{icon}</div>
            <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">{title}</span>
        </div>
    );
}