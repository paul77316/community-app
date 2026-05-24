"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Search as SearchIcon, Star, Zap, Inbox } from "lucide-react";

const CATEGORIES = ["All", "Indoor", "Outdoor", "Pro", "Private"];

// CRITICAL: Ensure 'export' is here so the detail page can import this array
export const COURTS = [
  { 
    id: 1, 
    name: "The Neon Kitchen", 
    price: 45, 
    image: "/images/img1.jpg", 
    status: "Available",
    type: "Indoor",
    rating: 4.9,
    location: "Greenwich Club"
  },
  { 
    id: 2, 
    name: "Coastal Dinks 4", 
    price: 32, 
    image: "/images/img2.jpg", 
    status: "Available",
    type: "Outdoor",
    rating: 4.7,
    location: "Malibu Sands"
  },
  { 
    id: 3, 
    name: "Summit Pro Arena", 
    price: 60, 
    image: "/images/img3.jpg", 
    status: "Busy",
    type: "Pro",
    rating: 5.0,
    location: "Aspen Courts"
  },
  { 
    id: 4, 
    name: "The Private Baseline", 
    price: 50, 
    image: "/images/img4.jpg", 
    status: "Available",
    type: "Private",
    rating: 4.8,
    location: "Hidden Hills"
  },
];

function CourtCard({ court, onSelect }: { court: any; onSelect: (c: any) => void }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (imgRef.current?.complete) {
      setIsLoaded(true);
    }
  }, []);

  return (
    <div 
      onClick={() => court.status === 'Available' && onSelect(court)}
      className="group cursor-pointer animate-in fade-in zoom-in duration-300"
    >
      <div className="relative aspect-square rounded-2xl overflow-hidden mb-3 bg-slate-100 shadow-sm transition-transform duration-300 group-hover:shadow-md group-active:scale-[0.98]">
        {!isLoaded && (
          <div className="absolute inset-0 bg-slate-200 animate-pulse flex items-center justify-center z-0">
            <span className="text-[10px] text-slate-400 font-medium tracking-tight uppercase">PicklePlace</span>
          </div>
        )}

        <img 
          ref={imgRef}
          src={court.image} 
          alt={court.name}
          onLoad={() => setIsLoaded(true)}
          className={`relative w-full h-full object-cover z-10 transition-opacity duration-500 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
        
        <div className="absolute bottom-2 right-2 z-20">
          <div className="bg-white/95 backdrop-blur px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm border border-slate-100">
            <Star size={10} className="fill-[#BDFF00] text-[#BDFF00]" />
            <span className="text-[10px] font-bold text-slate-800">{court.rating}</span>
          </div>
        </div>

        {court.status === 'Busy' && (
          <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] flex items-center justify-center z-30">
            <span className="text-[10px] font-bold text-slate-900 uppercase tracking-widest bg-white px-3 py-1 rounded-full shadow-sm border border-slate-100">Full</span>
          </div>
        )}
      </div>

      <div className="px-1">
        <div className="flex justify-between items-start gap-2">
          <h3 className="text-sm font-semibold text-slate-800 leading-tight group-hover:text-slate-600 truncate">{court.name}</h3>
          <p className="text-sm font-bold text-slate-900">${court.price}</p>
        </div>
        
        <div className="flex items-center justify-between mt-1 text-slate-400">
          <span className="text-[11px] flex items-center gap-0.5">
            <MapPin size={10} /> {court.location}
          </span>
          <Zap size={12} className="opacity-0 group-hover:opacity-100 transition-opacity text-[#BDFF00]" />
        </div>
      </div>
    </div>
  );
}

export default function BookingsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const filteredCourts = COURTS.filter(court => {
    const matchesCategory = activeCategory === "All" || court.type === activeCategory;
    const matchesSearch = court.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          court.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-white pb-12">
      {/* HEADER SECTION */}
      <div className="max-w-7xl mx-auto px-6 pt-10 pb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
          <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">
            Courts <span className="text-slate-400 font-light">near you</span>
          </h1>

          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name or club..."
              className="bg-slate-50 border-none pl-9 pr-4 py-2 rounded-full text-sm outline-none focus:ring-2 focus:ring-[#BDFF00]/40 w-64 transition-all"
            />
          </div>
        </div>

        {/* CATEGORY FILTERS */}
        <div className="flex gap-2 mt-4 overflow-x-auto no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-medium transition-all duration-200
                ${activeCategory === cat 
                  ? "bg-slate-900 text-white shadow-md scale-105" 
                  : "bg-white text-slate-500 border border-slate-200 hover:bg-slate-50 hover:border-slate-300"}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* GRID SECTION */}
      <div className="max-w-7xl mx-auto px-6">
        {filteredCourts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredCourts.map((court) => (
              <CourtCard 
                key={court.id} 
                court={court} 
                onSelect={(c) => router.push(`/user/bookings/${c.id}`)} 
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
            <Inbox size={48} strokeWidth={1} className="mb-4" />
            <p className="text-sm font-light">No courts found in this category.</p>
            <button 
              onClick={() => {setActiveCategory("All"); setSearchQuery("");}}
              className="mt-4 text-xs font-bold text-slate-900 underline underline-offset-4"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}