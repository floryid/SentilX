export default function LoginPage() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="bg-slate-900 p-8 rounded-lg border border-slate-800 w-full max-w-md shadow-2xl shadow-red-900/10">
            <div className="text-center mb-8">
                 <h1 className="text-3xl font-bold text-red-500 tracking-wider mb-2">SENTINEL<span className="text-white">X</span></h1>
                 <p className="text-slate-500 text-sm">Enterprise Security Command Center</p>
            </div>
            
            <form className="space-y-5">
                <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">Security ID</label>
                    <input type="text" className="w-full bg-slate-950 text-white border border-slate-700 rounded-md px-4 py-2 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500" placeholder="SOC-User-ID" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">Passphrase</label>
                    <input type="password" className="w-full bg-slate-950 text-white border border-slate-700 rounded-md px-4 py-2 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500" placeholder="••••••••••••" />
                </div>
                <div className="flex items-center justify-between text-xs">
                     <label className="flex items-center text-slate-400">
                         <input type="checkbox" className="mr-2 rounded bg-slate-800 border-slate-700 text-red-600 focus:ring-red-500" />
                         Secure Session
                     </label>
                     <a href="#" className="text-red-500 hover:text-red-400">Emergency Access?</a>
                </div>
                <button type="button" className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-md transition-colors shadow-lg shadow-red-900/20">
                    AUTHENTICATE
                </button>
            </form>
            
            <div className="mt-8 pt-6 border-t border-slate-800 text-center text-xs text-slate-600">
                <p>Restricted Access System. All activities are monitored and logged.</p>
                <p className="mt-1">IP: 127.0.0.1 | Node: IND-01</p>
            </div>
        </div>
    </div>
  )
}
