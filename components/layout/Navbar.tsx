"use client";

import { useState } from "react";
import { Search, Bell, User, Settings, LogOut, CheckCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { logout } from "../../lib/api/auth";
import { removeToken } from "../../lib/auth/token";

export default function Navbar() {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const router = useRouter();

  const handleLogout = async () => {
        try {
          await logout(); // call Laravel (optional)
        } catch (err) {
          console.log("Logout API failed, forcing logout");
        }

        // always clear token locally
        removeToken();

        // close dropdown
        setShowProfile(false);

        // redirect to login
        router.push("/login");
  };
  
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100 px-8 py-4 flex items-center justify-between">
      
      {/* SEARCH */}
      <div className="relative w-full max-w-md group">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-cyan-500 transition-colors" size={18} />
        <input
          type="text"
          placeholder="Search courts, players..."
          className="w-full bg-slate-100 text-slate-900 placeholder-slate-400 pl-10 pr-4 py-2.5 rounded-2xl outline-none border border-transparent focus:border-cyan-200 focus:bg-white transition-all shadow-sm"
        />
      </div>

      {/* ACTION BUTTONS */}
      <div className="flex items-center gap-3 relative">
        
        {/* NOTIFICATIONS BOX */}
        <div className="relative">
          <button 
            onClick={() => { setShowNotifications(!showNotifications); setShowProfile(false); }}
            className={`p-2.5 rounded-xl transition-all ${showNotifications ? 'bg-cyan-50 text-cyan-600' : 'text-slate-400 hover:bg-slate-100'}`}
          >
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 border-2 border-white rounded-full"></span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 bg-white border border-slate-100 rounded-2xl shadow-xl p-4 animate-in fade-in zoom-in duration-200">
              <h3 className="font-bold text-slate-900 mb-3 px-2">Notifications</h3>
              <div className="space-y-1">
                <div className="flex gap-3 p-3 hover:bg-slate-50 rounded-xl cursor-pointer transition text-sm">
                  <CheckCircle size={14} className="text-green-500 mt-1" />
                  <div>
                    <p className="text-slate-700 leading-snug">Booking confirmed at Center Court</p>
                    <span className="text-[10px] text-slate-400 uppercase font-medium">2m ago</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* PROFILE DROPDOWN */}
        <div className="relative">
          <button 
            onClick={() => { setShowProfile(!showProfile); setShowNotifications(false); }}
            className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 border-2 border-white shadow-md flex items-center justify-center text-white font-bold cursor-pointer hover:scale-105 transition active:scale-95"
          >
            P
          </button>

          {showProfile && (
            <div className="absolute right-0 mt-3 w-56 bg-white border border-slate-100 rounded-2xl shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="p-4 bg-slate-50/50 border-b border-slate-100">
                <p className="text-sm font-bold text-slate-900">Pickle Pro</p>
                <p className="text-xs text-slate-500">pro@pickleplace.com</p>
              </div>
              <div className="p-2">
                <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-lg transition">
                  <User size={16} /> My Profile
                </button>
                <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-lg transition">
                  <Settings size={16} /> Settings
                </button>
                <div className="my-1 border-t border-slate-100" />
                <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-500 hover:bg-red-50 rounded-lg transition">
                  <LogOut size={16} /> Log Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}