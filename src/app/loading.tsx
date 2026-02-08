export default function Loading() {
  return (
    <div className="flex items-center justify-center h-full min-h-[50vh]">
      <div className="flex flex-col items-center">
        <div className="w-12 h-12 border-4 border-red-500/30 border-t-red-500 rounded-full animate-spin"></div>
        <p className="mt-4 text-slate-500 animate-pulse">Loading security modules...</p>
      </div>
    </div>
  );
}
