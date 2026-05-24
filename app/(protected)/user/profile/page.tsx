export default function ProfilePage() {
  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
      
      <div className="flex flex-col md:flex-row items-center gap-6">
        
        <div className="w-28 h-28 rounded-full bg-black text-white flex items-center justify-center text-3xl font-bold">
          P
        </div>

        <div>
          <h1 className="text-3xl font-bold">
            Paul Guillen
          </h1>

          <p className="text-gray-500 mt-1">
            Intermediate Pickleball Player
          </p>

          <div className="flex gap-4 mt-4">
            <div className="bg-gray-100 px-4 py-2 rounded-xl text-sm">
              12 Bookings
            </div>

            <div className="bg-gray-100 px-4 py-2 rounded-xl text-sm">
              5 Favorite Courts
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}