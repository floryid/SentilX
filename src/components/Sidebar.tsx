"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Bell, 
  ShieldAlert, 
  Activity, 
  Map, 
  FileText, 
  Server, 
  Shield, 
  Zap, 
  BarChart, 
  Settings,
  X
} from 'lucide-react';
import { clsx } from 'clsx';
import { useSidebar } from '@/context/SidebarContext';
import { useLanguage } from '@/context/LanguageContext';

export default function Sidebar() {
  const pathname = usePathname();
  const { isOpen, closeSidebar } = useSidebar();
  const { t } = useLanguage();

  const navigation = [
    { name: t.sidebar.dashboard, href: '/dashboard', icon: LayoutDashboard },
    { name: t.sidebar.alerts, href: '/alerts', icon: Bell },
    { name: t.sidebar.incidents, href: '/incidents', icon: ShieldAlert },
    { name: t.sidebar.liveTraffic, href: '/live-traffic', icon: Activity },
    { name: t.sidebar.threatMap, href: '/threat-map', icon: Map },
    { name: t.sidebar.logs, href: '/logs', icon: FileText },
    { name: t.sidebar.assets, href: '/assets', icon: Server },
    { name: t.sidebar.rules, href: '/rules', icon: Shield },
    { name: t.sidebar.response, href: '/response', icon: Zap },
    { name: t.sidebar.reports, href: '/reports', icon: BarChart },
    { name: t.sidebar.settings, href: '/settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={closeSidebar}
        />
      )}
      
      <div className={clsx(
        "flex flex-col w-64 bg-slate-900 border-r border-slate-800 h-screen fixed left-0 top-0 overflow-y-auto z-40 transition-transform duration-300 ease-in-out",
        isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      )}>
        <div className="flex items-center justify-between h-16 border-b border-slate-800 px-4">
          <h1 className="text-xl font-bold text-red-500 tracking-wider">SENTINEL<span className="text-white">X</span></h1>
          <button 
            onClick={closeSidebar}
            className="md:hidden text-slate-400 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>
        <nav className="flex-1 px-2 py-4 space-y-1">
          {navigation.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => {
                  // Optional: Close sidebar on mobile when link clicked
                  if (window.innerWidth < 768) closeSidebar();
                }}
                className={clsx(
                  isActive
                    ? 'bg-slate-800 text-white border-l-4 border-red-500'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white',
                  'group flex items-center px-2 py-2 text-sm font-medium rounded-r-md transition-colors'
                )}
              >
                <item.icon
                  className={clsx(
                    isActive ? 'text-red-500' : 'text-slate-500 group-hover:text-white',
                    'mr-3 flex-shrink-0 h-5 w-5'
                  )}
                  aria-hidden="true"
                />
                {item.name}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-white font-bold">
              A
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-white">Admin User</p>
              <p className="text-xs text-slate-500">Security Analyst</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
