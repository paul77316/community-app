export default function Card({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white border border-gray-100 shadow-xl rounded-2xl p-8">
      {children}
    </div>
  );
}