export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 pb-20">
      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-8 pt-16 pb-12">
        <div className="flex flex-col items-start mb-12">
          <span className="text-cyan-600 font-semibold text-sm tracking-wider uppercase mb-3">Welcome back, Player</span>
          <h1 className="text-5xl font-extrabold tracking-tight text-slate-900">
            Book Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">Next Match</span>
          </h1>
          <p className="text-slate-500 mt-4 text-lg max-w-xl">
            Seamless court reservations for the modern pickleball community.
          </p>
        </div>

        {/* Featured Card */}
        <div className="relative group rounded-3xl overflow-hidden shadow-2xl shadow-slate-200">
          <img
            src="https://images.unsplash.com/photo-1547347298-4074fc3086f0"
            className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
            alt="court"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent flex flex-col justify-end p-10">
            <h2 className="text-white text-3xl font-bold">Center Court Arena</h2>
            <p className="text-slate-200 mb-4">Now available for weekend tournaments.</p>
            <button className="w-fit bg-white text-slate-900 px-6 py-2 rounded-full font-semibold hover:bg-cyan-400 transition">
              Explore Venue
            </button>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-6xl mx-auto px-8 grid md:grid-cols-3 gap-8">
        {[
          { title: "Find Courts", img: "https://images.unsplash.com/photo-1517649763962-0c623066013b", desc: "Discover local venues with real-time availability." },
          { title: "Quick Booking", img: "https://images.unsplash.com/photo-1599058917212-d750089bc07e", desc: "One-tap reservation system with instant confirmation." },
          { title: "Community", img: "https://images.unsplash.com/photo-1600965962102-9d260a71890d", desc: "Join leagues and find players at your skill level." }
        ].map((feature, i) => (
          <div key={i} className="group bg-white border border-slate-100 rounded-3xl p-4 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <img src={feature.img} className="h-48 w-full object-cover rounded-2xl mb-4" />
            <div className="px-2">
              <h3 className="font-bold text-lg text-slate-800">{feature.title}</h3>
              <p className="text-sm text-slate-500 mt-1 leading-relaxed">{feature.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}