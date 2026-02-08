"use client";

import { useState } from 'react';
import { FileText, Filter, Download, Search, AlertCircle, Info, AlertTriangle, XCircle } from 'lucide-react';
import { clsx } from 'clsx';
import ScrollReveal from '@/components/ScrollReveal';

const mockLogs = Array.from({ length: 50 }).map((_, i) => ({
  id: `LOG-${1000 + i}`,
  timestamp: new Date(Date.now() - i * 1000 * 60).toISOString(),
  level: ['INFO', 'WARN', 'ERROR', 'CRITICAL'][Math.floor(Math.random() * 4)],
  service: ['Auth Service', 'Database', 'WAF', 'API Gateway', 'System'][Math.floor(Math.random() * 5)],
  message: [
    'User login successful',
    'Failed login attempt',
    'SQL Injection detected',
    'Connection timeout',
    'API rate limit exceeded',
    'New firewall rule applied',
    'System backup completed'
  ][Math.floor(Math.random() * 7)],
  source: `192.168.1.${Math.floor(Math.random() * 255)}`,
}));

export default function LogsPage() {
  const [filterLevel, setFilterLevel] = useState('ALL');
  const [search, setSearch] = useState('');

  const filteredLogs = mockLogs.filter(log => {
    if (filterLevel !== 'ALL' && log.level !== filterLevel) return false;
    if (search && !log.message.toLowerCase().includes(search.toLowerCase()) && !log.id.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <ScrollReveal direction="down">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-white">System Logs</h2>
            <p className="text-slate-400">Centralized log management and analysis</p>
          </div>
          <button className="flex items-center space-x-2 px-4 py-2 bg-slate-800 text-white rounded-md hover:bg-slate-700 transition-colors border border-slate-700">
            <Download className="w-4 h-4" />
            <span>Export Logs</span>
          </button>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.2} direction="up">
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-4">
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search logs by ID or message..."
                className="w-full bg-slate-950 text-white border border-slate-700 rounded-md pl-10 pr-4 py-2 focus:outline-none focus:border-blue-500"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              {['ALL', 'INFO', 'WARN', 'ERROR', 'CRITICAL'].map((level) => (
                <button
                  key={level}
                  onClick={() => setFilterLevel(level)}
                  className={clsx(
                    "px-4 py-2 rounded-md text-sm font-medium transition-colors border",
                    filterLevel === level
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-slate-950 text-slate-400 border-slate-700 hover:text-white"
                  )}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-xs text-slate-500 uppercase">
                  <th className="px-4 py-3">Timestamp</th>
                  <th className="px-4 py-3">Level</th>
                  <th className="px-4 py-3">Service</th>
                  <th className="px-4 py-3">Message</th>
                  <th className="px-4 py-3">Source</th>
                  <th className="px-4 py-3">Log ID</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {filteredLogs.map((log) => (
                  <tr key={log.id} className="border-b border-slate-800/50 hover:bg-slate-800/50 transition-colors font-mono">
                    <td className="px-4 py-3 text-slate-400 whitespace-nowrap">{log.timestamp}</td>
                    <td className="px-4 py-3">
                      <span className={clsx(
                        "flex items-center gap-1.5 w-fit px-2 py-0.5 rounded text-xs font-bold",
                        log.level === 'CRITICAL' ? "text-red-500 bg-red-900/20" :
                        log.level === 'ERROR' ? "text-orange-500 bg-orange-900/20" :
                        log.level === 'WARN' ? "text-yellow-500 bg-yellow-900/20" :
                        "text-blue-500 bg-blue-900/20"
                      )}>
                        {log.level === 'CRITICAL' && <XCircle className="w-3 h-3" />}
                        {log.level === 'ERROR' && <AlertCircle className="w-3 h-3" />}
                        {log.level === 'WARN' && <AlertTriangle className="w-3 h-3" />}
                        {log.level === 'INFO' && <Info className="w-3 h-3" />}
                        {log.level}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-300">{log.service}</td>
                    <td className="px-4 py-3 text-white">{log.message}</td>
                    <td className="px-4 py-3 text-slate-400">{log.source}</td>
                    <td className="px-4 py-3 text-slate-500 text-xs">{log.id}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredLogs.length === 0 && (
              <div className="text-center py-12 text-slate-500">
                <FileText className="w-12 h-12 mx-auto mb-3 opacity-20" />
                <p>No logs found matching your criteria</p>
              </div>
            )}
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
