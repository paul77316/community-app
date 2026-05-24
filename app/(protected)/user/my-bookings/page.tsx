"use client";

import { useState, useMemo } from "react";
import { 
  Calendar as CalendarIcon, 
  Clock, 
  MapPin, 
  MoreHorizontal, 
  CheckCircle2, 
  Timer, 
  XCircle,
  ChevronLeft,
  ChevronRight,
  Inbox
} from "lucide-react";

const ITEMS_PER_PAGE = 3;

// Expanded Mock Data to demonstrate pagination
const MY_BOOKINGS = [
  { id: "BK-9021", courtName: "The Neon Kitchen", location: "Greenwich Club", date: "May 20, 2026", time: "08:00 AM", price: 45, status: "Confirmed", image: "/images/img1.jpg" },
  { id: "BK-8842", courtName: "Coastal Dinks 4", location: "Malibu Sands", date: "May 12, 2026", time: "02:00 PM", price: 32, status: "Pending", image: "/images/img2.jpg" },
  { id: "BK-7710", courtName: "Summit Pro Arena", location: "Aspen Courts", date: "May 05, 2026", time: "10:00 AM", price: 60, status: "Confirmed", image: "/images/img3.jpg" },
  { id: "BK-6621", courtName: "The Private Baseline", location: "Hidden Hills", date: "May 01, 2026", time: "04:00 PM", price: 50, status: "Pending", image: "/images/img4.jpg" },
];

export default function MyBookingsPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  // 1. FILTER LOGIC
  const filteredData = useMemo(() => {
    return MY_BOOKINGS.filter((booking) => {
      if (activeFilter === "All") return true;
      return booking.status === activeFilter;
    });
  }, [activeFilter]);

  // 2. PAGINATION LOGIC
  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredData.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredData, currentPage]);

  const handleFilterChange = (filter: string) => {
    setActiveFilter(filter);
    setCurrentPage(1); // Reset to page 1 when filter changes
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-20">
      {/* HEADER & FILTERS */}
      <div className="bg-white border-b border-slate-100 sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">My Reservations</h1>
              <p className="text-sm text-slate-400 font-medium">Manage your upcoming and past games</p>
            </div>

            <div className="flex bg-slate-100 p-1 rounded-2xl w-fit">
              {["All", "Confirmed", "Pending"].map((status) => (
                <button
                  key={status}
                  onClick={() => handleFilterChange(status)}
                  className={`px-6 py-2 rounded-[0.9rem] text-xs font-bold transition-all ${
                    activeFilter === status 
                    ? "bg-white text-slate-900 shadow-sm" 
                    : "text-slate-400 hover:text-slate-600"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10 space-y-6">
        {paginatedData.length > 0 ? (
          <>
            {paginatedData.map((booking) => (
              <div key={booking.id} className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden flex flex-col md:flex-row group">
                <div className="w-full md:w-56 h-48 md:h-auto overflow-hidden relative">
                  <img src={booking.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 left-4">
                    <StatusBadge status={booking.status} />
                  </div>
                </div>

                <div className="flex-1 p-8 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{booking.id}</span>
                      <h3 className="text-xl font-bold text-slate-900 mt-1">{booking.courtName}</h3>
                      <div className="flex items-center gap-1.5 text-slate-400 text-sm mt-1">
                        <MapPin size={14} /> {booking.location}
                      </div>
                    </div>
                    <button className="text-slate-300 hover:text-slate-600"><MoreHorizontal size={20}/></button>
                  </div>

                  <div className="flex flex-wrap items-center gap-6 mt-6 pt-6 border-t border-slate-50">
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400"><CalendarIcon size={16}/></div>
                      <span className="text-sm font-bold text-slate-700">{booking.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400"><Clock size={16}/></div>
                      <span className="text-sm font-bold text-slate-700">{booking.time}</span>
                    </div>
                    <div className="ml-auto font-black text-xl text-slate-900">${booking.price}</div>
                  </div>
                </div>
              </div>
            ))}

            {/* PAGINATION CONTROLS */}
            <div className="flex items-center justify-center gap-4 pt-10">
              <button 
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(p => p - 1)}
                className="p-3 bg-white rounded-2xl border border-slate-100 disabled:opacity-30 hover:bg-slate-50 transition-all"
              >
                <ChevronLeft size={20} />
              </button>
              <span className="text-xs font-black text-slate-400 uppercase tracking-widest">
                Page {currentPage} <span className="mx-2">/</span> {totalPages}
              </span>
              <button 
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(p => p + 1)}
                className="p-3 bg-white rounded-2xl border border-slate-100 disabled:opacity-30 hover:bg-slate-50 transition-all"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </>
        ) : (
          <div className="py-20 text-center space-y-4">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-300">
              <Inbox size={32} />
            </div>
            <p className="text-slate-400 font-medium tracking-tight">No {activeFilter.toLowerCase()} bookings found.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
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