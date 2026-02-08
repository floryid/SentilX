"use client";

import { Bell, Search, Menu } from 'lucide-react';
import { useSidebar } from '@/context/SidebarContext';

export default function TopBar() {
  const { toggleSidebar } = useSidebar();

  return (
    <div className="h-16 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-4 md:px-6 fixed top-0 right-0 left-0 md:left-64 z-10 transition-[left] duration-300">
      <div className="flex items-center space-x-4">
        <button 
          onClick={toggleSidebar}
          className="md:hidden text-slate-400 hover:text-white mr-2"
        >
          <Menu size={24} />
        </button>
        
        <div className="hidden md:flex items-center px-4 py-2 bg-slate-800 rounded-md border border-slate-700">
          <span className="text-slate-400 text-sm font-medium mr-2">Threat Level:</span>
          <span className="text-red-500 font-bold animate-pulse">HIGH 🔴</span>
        </div>
        <div className="hidden lg:flex items-center px-4 py-2 bg-slate-800 rounded-md border border-slate-700">
          <span className="text-slate-400 text-sm font-medium mr-2">Active Attacks:</span>
          <span className="text-white font-bold">3</span>
        </div>
        <div className="hidden xl:block text-xs text-slate-500">
          Last Attack: <span className="text-slate-300">12 seconds ago</span>
        </div>
      </div>

      <div className="flex items-center space-x-2 md:space-x-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Search..."
            className="bg-slate-800 text-sm text-white rounded-full pl-10 pr-4 py-1.5 border border-slate-700 focus:outline-none focus:border-red-500 w-32 md:w-64 transition-all focus:w-48 md:focus:w-72"
          />
          <Search className="absolute left-3 top-2 h-4 w-4 text-slate-500" />
        </div>
        <button className="relative p-2 text-slate-400 hover:text-white rounded-full hover:bg-slate-800 transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
        </button>
      </div>
    </div>
  );
}
