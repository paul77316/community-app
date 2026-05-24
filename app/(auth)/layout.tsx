export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 shadow-lg rounded-2xl overflow-hidden bg-white">
        
        {/* LEFT SIDE (Brand / Info) */}
        <div className="hidden md:flex flex-col justify-center items-center bg-gray-50 p-10">
          <div className="text-center space-y-4">
            <img
              src="/logo.png"
              alt="Logo"
              className="w-28 h-28 mx-auto"
            />

            <h1 className="text-3xl font-bold text-gray-900">
              PicklePlace
            </h1>

            <p className="text-gray-500">
              Play. Book. Connect.
            </p>

            <p className="text-sm text-gray-400 max-w-sm">
              A community platform for booking courts, meeting players,
              and growing your pickleball network.
            </p>
          </div>
        </div>

        {/* RIGHT SIDE (Auth Pages) */}
        <div className="flex items-center justify-center p-6 bg-white">
          <div className="w-full max-w-md">
            {children}
          </div>
        </div>

      </div>
    </div>
  );
}