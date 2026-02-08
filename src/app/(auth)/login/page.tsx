"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, User, ArrowRight, AlertTriangle } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate login delay
    setTimeout(() => {
      router.push('/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 z-0">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(220,38,38,0.1),transparent_50%)]"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-900/10 rounded-full blur-3xl"></div>
            <div className="absolute top-10 left-10 w-72 h-72 bg-red-900/10 rounded-full blur-3xl"></div>
        </div>

        {/* Grid Pattern */}
        <div className="absolute inset-0 z-0 opacity-20" 
             style={{ backgroundImage: 'radial-gradient(#334155 1px, transparent 1px)', backgroundSize: '30px 30px' }}>
        </div>

        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-slate-900/80 backdrop-blur-xl p-8 rounded-2xl border border-slate-800 w-full max-w-md shadow-2xl shadow-red-900/20 relative z-10"
        >
            <div className="text-center mb-8">
                 <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="inline-flex items-center justify-center p-3 bg-red-500/10 rounded-full mb-4 ring-1 ring-red-500/30"
                 >
                    <Shield className="w-8 h-8 text-red-500" />
                 </motion.div>
                 <h1 className="text-3xl font-bold text-white tracking-wider mb-2">SENTINEL<span className="text-red-500">X</span></h1>
                 <p className="text-slate-400 text-sm">Enterprise Security Command Center</p>
            </div>
            
            <form onSubmit={handleLogin} className="space-y-5">
                <div className="space-y-1">
                    <label className="block text-sm font-medium text-slate-400">Security ID</label>
                    <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                        <input 
                            type="text" 
                            className="w-full bg-slate-950/50 text-white border border-slate-700 rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all placeholder:text-slate-600" 
                            placeholder="SOC-User-ID"
                            defaultValue="ADMIN-001"
                        />
                    </div>
                </div>
                <div className="space-y-1">
                    <label className="block text-sm font-medium text-slate-400">Passphrase</label>
                    <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                        <input 
                            type="password" 
                            className="w-full bg-slate-950/50 text-white border border-slate-700 rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all placeholder:text-slate-600" 
                            placeholder="••••••••••••"
                            defaultValue="password"
                        />
                    </div>
                </div>
                
                <div className="flex items-center justify-between text-xs">
                     <label className="flex items-center text-slate-400 cursor-pointer hover:text-slate-300 transition-colors">
                         <input type="checkbox" className="mr-2 rounded bg-slate-800 border-slate-700 text-red-600 focus:ring-red-500 w-4 h-4" defaultChecked />
                         Secure Session
                     </label>
                     <a href="#" className="text-red-500 hover:text-red-400 font-medium transition-colors">Emergency Access?</a>
                </div>

                <button 
                    type="submit" 
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold py-3.5 rounded-lg transition-all shadow-lg shadow-red-900/20 active:scale-[0.98] flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {isLoading ? (
                        <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            <span>AUTHENTICATING...</span>
                        </>
                    ) : (
                        <>
                            <span>AUTHENTICATE</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </>
                    )}
                </button>
            </form>
            
            <div className="mt-8 pt-6 border-t border-slate-800/50 text-center text-xs text-slate-600">
                <div className="flex items-center justify-center gap-2 mb-2 text-red-900/50">
                    <AlertTriangle className="w-4 h-4" />
                    <span className="font-mono">RESTRICTED AREA</span>
                </div>
                <p>System activity is monitored and logged.</p>
                <p className="mt-1 font-mono text-slate-700">IP: 127.0.0.1 | Node: IND-01</p>
            </div>
        </motion.div>
    </div>
  )
}
