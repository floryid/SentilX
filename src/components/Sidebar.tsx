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
  Settings 
} from 'lucide-react';
import { clsx } from 'clsx';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Alerts', href: '/alerts', icon: Bell },
  { name: 'Incidents', href: '/incidents', icon: ShieldAlert },
  { name: 'Live Traffic', href: '/live-traffic', icon: Activity },
  { name: 'Threat Map', href: '/threat-map', icon: Map },
  { name: 'Logs', href: '/logs', icon: FileText },
  { name: 'Assets', href: '/assets', icon: Server },
  { name: 'Rules', href: '/rules', icon: Shield },
  { name: 'Response', href: '/response', icon: Zap },
  { name: 'Reports', href: '/reports', icon: BarChart },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex flex-col w-64 bg-slate-900 border-r border-slate-800 h-screen fixed left-0 top-0 overflow-y-auto">
      <div className="flex items-center justify-center h-16 border-b border-slate-800">
        <h1 className="text-xl font-bold text-red-500 tracking-wider">SENTINEL<span className="text-white">X</span></h1>
      </div>
      <nav className="flex-1 px-2 py-4 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.name}
              href={item.href}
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
  );
}
