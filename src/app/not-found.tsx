import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-950 text-white">
      <h1 className="text-9xl font-bold text-slate-800">404</h1>
      <h2 className="text-2xl font-bold mt-4">Page Not Found</h2>
      <p className="text-slate-400 mt-2">The resource you are looking for does not exist or has been moved.</p>
      <Link 
        href="/dashboard"
        className="mt-8 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-md transition-colors"
      >
        Return to Dashboard
      </Link>
    </div>
  );
}
