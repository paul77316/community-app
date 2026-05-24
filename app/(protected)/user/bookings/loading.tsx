export default function Loading() {
  return (
    <div className="p-8 space-y-8 animate-pulse">
      <div className="h-20 bg-slate-200 rounded-3xl w-1/3" />
      <div className="grid grid-cols-3 gap-8">
        <div className="h-80 bg-slate-200 rounded-[2rem]" />
        <div className="h-80 bg-slate-200 rounded-[2rem]" />
        <div className="h-80 bg-slate-200 rounded-[2rem]" />
      </div>
    </div>
  )
}