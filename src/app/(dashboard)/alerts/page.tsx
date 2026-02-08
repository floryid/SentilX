"use client";

import { useState, useEffect, useMemo } from 'react';
import { 
  AlertCircle, Shield, Ban, Eye, Search, Filter, 
  Download, Play, Pause, Trash2, CheckSquare, 
  MoreVertical, RefreshCw, ChevronLeft, ChevronRight,
  Archive, AlertTriangle, CheckCircle, Clock
} from 'lucide-react';
import { clsx } from 'clsx';
import { useLanguage } from '@/context/LanguageContext';
import ScrollReveal from '@/components/ScrollReveal';

// --- Types ---
type Severity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'INFO';
type Status = 'New' | 'Investigating' | 'Resolved' | 'False Positive' | 'Blocked';
type ActionType = 'Block IP' | 'Dismiss' | 'Investigate';

interface Alert {
  id: string;
  timestamp: Date;
  severity: Severity;
  type: string;
  source: {
    ip: string;
    country: string;
    asn: string;
  };
  target: string;
  status: Status;
  message: string;
}

// --- Mock Data Helpers ---
const generateMockAlert = (): Alert => {
  const severities: Severity[] = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL', 'INFO'];
  const types = ['SQL Injection', 'XSS Attempt', 'Brute Force', 'Port Scan', 'Malware C&C', 'DDoS Volumetric', 'Unauthorized Access'];
  const countries = ['US', 'CN', 'RU', 'BR', 'DE', 'ID', 'IN'];
  const statuses: Status[] = ['New', 'Blocked', 'Investigating'];
  
  const isCritical = Math.random() > 0.8;
  const severity = isCritical ? 'CRITICAL' : severities[Math.floor(Math.random() * severities.length)];
  
  return {
    id: `ALT-${new Date().getFullYear()}-${Math.floor(Math.random() * 100000).toString().padStart(6, '0')}`,
    timestamp: new Date(),
    severity,
    type: types[Math.floor(Math.random() * types.length)],
    source: {
      ip: `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
      country: countries[Math.floor(Math.random() * countries.length)],
      asn: `AS${Math.floor(Math.random() * 60000)}`
    },
    target: '/api/v1/auth',
    status: isCritical ? 'New' : statuses[Math.floor(Math.random() * statuses.length)],
    message: `Detected suspicious pattern matching ${types[Math.floor(Math.random() * types.length)]} signature.`
  };
};

const initialAlerts: Alert[] = Array.from({ length: 15 }).map((_, i) => {
  const alert = generateMockAlert();
  alert.timestamp = new Date(Date.now() - Math.floor(Math.random() * 10000000)); // Random time in past ~3 hours
  return alert;
}).sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

export default function AlertsPage() {
  const { t } = useLanguage();
  // --- State ---
  const [alerts, setAlerts] = useState<Alert[]>(initialAlerts);
  const [isLive, setIsLive] = useState(false);
  const [selectedAlerts, setSelectedAlerts] = useState<Set<string>>(new Set());
  
  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSeverity, setFilterSeverity] = useState<string>('All');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // --- Effects ---
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isLive) {
      interval = setInterval(() => {
        if (Math.random() > 0.6) { // 40% chance to spawn alert
          const newAlert = generateMockAlert();
          setAlerts(prev => [newAlert, ...prev].slice(0, 100)); // Keep max 100 alerts
        }
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [isLive]);

  // --- Handlers ---
  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedAlerts(new Set(currentAlerts.map(a => a.id)));
    } else {
      setSelectedAlerts(new Set());
    }
  };

  const handleSelectOne = (id: string) => {
    const newSelected = new Set(selectedAlerts);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedAlerts(newSelected);
  };

  const handleBulkAction = (action: string) => {
    if (selectedAlerts.size === 0) return;
    
    if (action === 'delete') {
      setAlerts(prev => prev.filter(a => !selectedAlerts.has(a.id)));
      setSelectedAlerts(new Set());
    } else if (action === 'resolve') {
      setAlerts(prev => prev.map(a => selectedAlerts.has(a.id) ? { ...a, status: 'Resolved' } : a));
      setSelectedAlerts(new Set());
    }
  };

  const handleSingleAction = (id: string, action: ActionType) => {
    if (action === 'Dismiss') {
      setAlerts(prev => prev.filter(a => a.id !== id));
    } else if (action === 'Block IP') {
      setAlerts(prev => prev.map(a => a.id === id ? { ...a, status: 'Blocked' } : a));
    }
  };

  // --- Derived State ---
  const filteredAlerts = useMemo(() => {
    return alerts.filter(alert => {
      const matchesSearch = 
        alert.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
        alert.source.ip.includes(searchQuery) ||
        alert.id.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesSeverity = filterSeverity === 'All' || alert.severity === filterSeverity;
      const matchesStatus = filterStatus === 'All' || alert.status === filterStatus;

      return matchesSearch && matchesSeverity && matchesStatus;
    });
  }, [alerts, searchQuery, filterSeverity, filterStatus]);

  const totalPages = Math.ceil(filteredAlerts.length / itemsPerPage);
  const currentAlerts = filteredAlerts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const stats = {
    total: alerts.length,
    critical: alerts.filter(a => a.severity === 'CRITICAL').length,
    high: alerts.filter(a => a.severity === 'HIGH').length,
    new: alerts.filter(a => a.status === 'New').length
  };

  // --- Render Helpers ---
  const getSeverityColor = (severity: Severity) => {
    switch (severity) {
      case 'CRITICAL': return 'text-red-500 bg-red-900/20 border-red-900';
      case 'HIGH': return 'text-orange-500 bg-orange-900/20 border-orange-900';
      case 'MEDIUM': return 'text-yellow-500 bg-yellow-900/20 border-yellow-900';
      case 'LOW': return 'text-blue-500 bg-blue-900/20 border-blue-900';
      default: return 'text-slate-400 bg-slate-800 border-slate-700';
    }
  };

  const getStatusColor = (status: Status) => {
    switch (status) {
      case 'Blocked': return 'text-red-400';
      case 'Resolved': return 'text-green-400';
      case 'New': return 'text-blue-400';
      case 'Investigating': return 'text-yellow-400';
      default: return 'text-slate-400';
    }
  };

  return (
    <div className="space-y-6 flex flex-col h-[calc(100vh-7rem)] min-h-[600px]">
      {/* Header Area */}
      <ScrollReveal direction="down">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <AlertCircle className="w-6 h-6 text-red-500" />
              {t.alertsPage.title}
            </h2>
            <p className="text-slate-400 text-sm">{t.alertsPage.subtitle}</p>
          </div>
          
          <div className="flex gap-3">
            <button 
              onClick={() => setIsLive(!isLive)}
              className={`flex items-center gap-2 px-4 py-2 rounded-md border font-medium transition-all ${
                isLive 
                  ? 'bg-red-500/20 text-red-400 border-red-500/50 animate-pulse' 
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
              }`}
            >
              {isLive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {isLive ? t.alertsPage.liveFeedActive : t.alertsPage.resumeFeed}
            </button>
            
            <button className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-slate-300 rounded-md border border-slate-700 hover:bg-slate-700 hover:text-white transition-colors">
              <Download className="w-4 h-4" />
              {t.alertsPage.export}
            </button>
          </div>
        </div>
      </ScrollReveal>

      {/* Stats Summary */}
      <ScrollReveal direction="up" delay={0.2}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-lg flex items-center justify-between">
            <div>
              <div className="text-slate-400 text-xs uppercase tracking-wider">{t.alertsPage.stats.total}</div>
              <div className="text-2xl font-bold text-white">{stats.total}</div>
            </div>
            <div className="p-2 bg-slate-800 rounded-full text-slate-400"><Filter className="w-5 h-5" /></div>
          </div>
          <div className="bg-red-900/10 border border-red-900/30 p-4 rounded-lg flex items-center justify-between">
            <div>
              <div className="text-red-400 text-xs uppercase tracking-wider">{t.alertsPage.stats.critical}</div>
              <div className="text-2xl font-bold text-red-500">{stats.critical}</div>
            </div>
            <div className="p-2 bg-red-900/20 rounded-full text-red-500"><AlertTriangle className="w-5 h-5" /></div>
          </div>
          <div className="bg-orange-900/10 border border-orange-900/30 p-4 rounded-lg flex items-center justify-between">
            <div>
              <div className="text-orange-400 text-xs uppercase tracking-wider">{t.alertsPage.stats.high}</div>
              <div className="text-2xl font-bold text-orange-500">{stats.high}</div>
            </div>
            <div className="p-2 bg-orange-900/20 rounded-full text-orange-500"><AlertCircle className="w-5 h-5" /></div>
          </div>
          <div className="bg-blue-900/10 border border-blue-900/30 p-4 rounded-lg flex items-center justify-between">
            <div>
              <div className="text-blue-400 text-xs uppercase tracking-wider">{t.alertsPage.stats.new}</div>
              <div className="text-2xl font-bold text-blue-500">{stats.new}</div>
            </div>
            <div className="p-2 bg-blue-900/20 rounded-full text-blue-500"><CheckCircle className="w-5 h-5" /></div>
          </div>
        </div>
      </ScrollReveal>

      {/* Main Content */}
      <ScrollReveal direction="up" delay={0.4} className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 bg-slate-900 border border-slate-800 rounded-lg overflow-hidden flex flex-col">
        {/* Toolbar */}
        <div className="p-4 border-b border-slate-800 flex flex-col md:flex-row gap-4 justify-between bg-slate-900/50">
          <div className="flex gap-2 flex-1 overflow-x-auto pb-2 md:pb-0">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input 
                type="text" 
                placeholder={t.alertsPage.searchPlaceholder} 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-md text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 w-full md:w-64"
              />
            </div>
            
            <select 
              value={filterSeverity}
              onChange={(e) => setFilterSeverity(e.target.value)}
              className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-md text-sm text-slate-300 focus:outline-none focus:border-blue-500"
            >
              <option value="All">{t.alertsPage.filters.allSeverities}</option>
              <option value="CRITICAL">Critical</option>
              <option value="HIGH">High</option>
              <option value="MEDIUM">Medium</option>
              <option value="LOW">Low</option>
            </select>

            <select 
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-md text-sm text-slate-300 focus:outline-none focus:border-blue-500"
            >
              <option value="All">{t.alertsPage.filters.allStatuses}</option>
              <option value="New">New</option>
              <option value="Investigating">Investigating</option>
              <option value="Resolved">Resolved</option>
              <option value="Blocked">Blocked</option>
            </select>
          </div>

          {selectedAlerts.size > 0 && (
            <div className="flex items-center gap-2 animate-in fade-in slide-in-from-right-5 duration-200">
              <span className="text-sm text-slate-400 mr-2">{selectedAlerts.size} {t.alertsPage.table.selected}</span>
              <button 
                onClick={() => handleBulkAction('resolve')}
                className="p-2 text-green-400 hover:bg-green-900/20 rounded-md transition-colors"
                title="Mark as Resolved"
              >
                <CheckCircle className="w-4 h-4" />
              </button>
              <button 
                onClick={() => handleBulkAction('delete')}
                className="p-2 text-red-400 hover:bg-red-900/20 rounded-md transition-colors"
                title="Delete"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Table */}
        <div className="flex-1 overflow-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-950 text-slate-400 text-xs uppercase sticky top-0 z-10 font-semibold tracking-wider">
              <tr>
                <th className="px-6 py-3 w-10">
                  <div className="flex items-center">
                    <input 
                      type="checkbox" 
                      className="rounded border-slate-700 bg-slate-900 text-blue-600 focus:ring-offset-slate-900"
                      onChange={handleSelectAll}
                      checked={currentAlerts.length > 0 && selectedAlerts.size === currentAlerts.length}
                    />
                  </div>
                </th>
                <th className="px-6 py-3">Severity</th>
                <th className="px-6 py-3">Time</th>
                <th className="px-6 py-3">Type / Message</th>
                <th className="px-6 py-3">Source</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {currentAlerts.map((alert) => (
                <tr 
                  key={alert.id} 
                  className={`group transition-colors ${selectedAlerts.has(alert.id) ? 'bg-blue-900/10' : 'hover:bg-slate-800/50'}`}
                >
                  <td className="px-6 py-4">
                    <input 
                      type="checkbox" 
                      className="rounded border-slate-700 bg-slate-900 text-blue-600 focus:ring-offset-slate-900"
                      checked={selectedAlerts.has(alert.id)}
                      onChange={() => handleSelectOne(alert.id)}
                    />
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase border ${getSeverityColor(alert.severity)}`}>
                      {alert.severity}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-slate-300 text-sm font-medium">{alert.timestamp.toLocaleTimeString()}</span>
                      <span className="text-slate-500 text-xs">{alert.timestamp.toLocaleDateString()}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 max-w-xs">
                    <div className="text-white font-medium text-sm">{alert.type}</div>
                    <div className="text-slate-500 text-xs truncate" title={alert.message}>{alert.message}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm text-slate-300">{alert.source.ip}</span>
                      <span className="text-xs text-slate-500 bg-slate-800 px-1.5 py-0.5 rounded">{alert.source.country}</span>
                    </div>
                    <div className="text-xs text-slate-600 mt-0.5">{alert.source.asn}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`flex items-center gap-1.5 text-sm font-medium ${getStatusColor(alert.status)}`}>
                      {alert.status === 'Blocked' && <Ban className="w-3.5 h-3.5" />}
                      {alert.status === 'Resolved' && <CheckCircle className="w-3.5 h-3.5" />}
                      {alert.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => handleSingleAction(alert.id, 'Block IP')}
                        className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-900/20 rounded transition-colors" 
                        title="Block IP"
                      >
                        <Ban className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 text-slate-400 hover:text-blue-400 hover:bg-blue-900/20 rounded transition-colors" title="Investigate">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleSingleAction(alert.id, 'Dismiss')}
                        className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded transition-colors" 
                        title="Dismiss"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              
              {currentAlerts.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-500">
                    <div className="flex flex-col items-center justify-center">
                      <Search className="w-10 h-10 mb-3 opacity-20" />
                      <p>No alerts found matching your criteria</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer / Pagination */}
        <div className="px-6 py-4 border-t border-slate-800 bg-slate-950 flex items-center justify-between">
          <div className="text-sm text-slate-500">
            Showing <span className="font-medium text-slate-300">{(currentPage - 1) * itemsPerPage + 1}</span> to <span className="font-medium text-slate-300">{Math.min(currentPage * itemsPerPage, filteredAlerts.length)}</span> of <span className="font-medium text-slate-300">{filteredAlerts.length}</span> results
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 bg-slate-900 border border-slate-800 rounded text-slate-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2 bg-slate-900 border border-slate-800 rounded text-slate-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
