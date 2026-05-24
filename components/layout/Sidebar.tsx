// components/layout/Sidebar.tsx
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Layout, Calendar, MapPin, User, Plus } from "lucide-react";

const menuItems = [
  { name: "Home", href: "/user/home", icon: Home },
//   { name: "Feed", href: "/feed", icon: Layout },
  { name: "Bookings", href: "/user/my-bookings", icon: Calendar },
  { name: "Courts", href: "/user/bookings", icon: MapPin },
  { name: "Profile", href: "/profile", icon: User },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 hidden h-screen w-64 flex-col border-r border-slate-800 bg-[#020617] px-6 py-8 md:flex">
      {/* BRAND / LOGO */}
      <div className="mb-10 px-2">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500 font-bold text-black">P</div>
          <span className="text-xl font-bold tracking-tight text-white">PicklePlace</span>
        </div>
      </div>

      {/* NAVIGATION */}
      <nav className="flex flex-1 flex-col gap-2">
        {menuItems.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all
                ${active 
                  ? "bg-cyan-500/10 text-cyan-400" 
                  : "text-slate-400 hover:bg-slate-900 hover:text-white"
                }`}
            >
              <Icon size={20} strokeWidth={active ? 2.5 : 2} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* CTA BUTTON */}
      <div className="pt-4">
        <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-500 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition-transform hover:scale-[1.02] active:scale-[0.98]">
          <Plus size={18} />
          New Booking
        </button>
      </div>
    </aside>
  );
}