"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  ShieldAlert, ArrowRight, Search, Filter, AlertTriangle, 
  CheckCircle, XCircle, Clock, MoreVertical, Eye, Ban, Trash2,
  RefreshCw, Activity
} from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import { useLanguage } from '@/context/LanguageContext';

// Types
interface Incident {
  id: string;
  timestamp: string;
  type: string;
  target: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  status: 'Open' | 'Investigating' | 'Mitigated' | 'Contained' | 'Closed';
  assignee?: string;
}

export default function IncidentsPage() {
  const { t } = useLanguage();

  // --- State ---
  const [incidents, setIncidents] = useState<Incident[]>([
    { id: 'INC-2026-00023', timestamp: '2 mins ago', type: 'SQL Injection Campaign', target: '10.0.0.15 (Web)', severity: 'HIGH', status: 'Open' },
    { id: 'INC-2026-00022', timestamp: '15 mins ago', type: 'XSS Attempt', target: '10.0.0.15 (Web)', severity: 'MEDIUM', status: 'Investigating' },
    { id: 'INC-2026-00021', timestamp: '1 hour ago', type: 'DDoS Attack', target: '10.0.0.5 (LB)', severity: 'CRITICAL', status: 'Mitigated' },
    { id: 'INC-2026-00020', timestamp: '2 hours ago', type: 'Brute Force SSH', target: '10.0.0.20 (DB)', severity: 'HIGH', status: 'Contained' },
    { id: 'INC-2026-00019', timestamp: '3 hours ago', type: 'Malware Signature', target: '10.0.0.50 (Backup)', severity: 'CRITICAL', status: 'Closed' },
  ]);

  const [filterSeverity, setFilterSeverity] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLive, setIsLive] = useState(true);
  const [showToast, setShowToast] = useState<{message: string, type: 'success' | 'error'} | null>(null);

  // --- Real-time Simulation ---
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      // 30% chance to generate a new incident every 5 seconds
      if (Math.random() > 0.7) {
        const types = ['SQL Injection', 'XSS Attempt', 'Port Scan', 'Brute Force', 'Anomaly Detection'];
        const severities: Incident['severity'][] = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];
        const targets = ['10.0.0.15', '10.0.0.20', '10.0.0.5', '10.0.0.100'];
        
        const newIncident: Incident = {
          id: `INC-2026-${Math.floor(Math.random() * 10000).toString().padStart(5, '0')}`,
          timestamp: 'Just now',
          type: types[Math.floor(Math.random() * types.length)],
          target: targets[Math.floor(Math.random() * targets.length)],
          severity: severities[Math.floor(Math.random() * severities.length)],
          status: 'Open'
        };

        setIncidents(prev => [newIncident, ...prev]);
        
        // Optional: Show toast for CRITICAL incidents
        if (newIncident.severity === 'CRITICAL') {
          setShowToast({ message: `New Critical Incident: ${newIncident.type}`, type: 'error' });
          setTimeout(() => setShowToast(null), 4000);
        }
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [isLive]);

  // --- Handlers ---
  const handleQuickAction = (id: string, action: 'block' | 'dismiss') => {
    if (action === 'block') {
      setShowToast({ message: `Initiating block protocol for ${id}...`, type: 'success' });
      // Simulate API call
      setTimeout(() => {
        setIncidents(prev => prev.map(inc => inc.id === id ? { ...inc, status: 'Mitigated' } : inc));
        setShowToast({ message: 'Threat mitigated successfully', type: 'success' });
        setTimeout(() => setShowToast(null), 3000);
      }, 1000);
    } else {
      setIncidents(prev => prev.filter(inc => inc.id !== id));
      setShowToast({ message: 'Incident dismissed', type: 'success' });
      setTimeout(() => setShowToast(null), 3000);
    }
  };

  // --- Derived State ---
  const filteredIncidents = incidents.filter(inc => {
    const matchesSearch = inc.type.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          inc.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          inc.target.includes(searchQuery);
    const matchesSeverity = filterSeverity === 'All' || inc.severity === filterSeverity;
    const matchesStatus = filterStatus === 'All' || inc.status === filterStatus;
    return matchesSearch && matchesSeverity && matchesStatus;
  });

  const stats = {
    total: incidents.length,
    critical: incidents.filter(i => i.severity === 'CRITICAL').length,
    open: incidents.filter(i => i.status === 'Open' || i.status === 'Investigating').length,
    mitigated: incidents.filter(i => i.status === 'Mitigated' || i.status === 'Contained').length
  };

  return (
    <div className="space-y-6 relative">
      {/* Toast Notification */}
      {showToast && (
        <div className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-xl flex items-center space-x-3 animate-in slide-in-from-top-2 fade-in duration-300 ${
          showToast.type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
        }`}>
          {showToast.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
          <span className="font-medium">{showToast.message}</span>
        </div>
      )}

      {/* Header */}
      <ScrollReveal direction="down">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <ShieldAlert className="w-6 h-6 text-red-500" />
              {t.incidentsPage.title}
            </h2>
            <p className="text-slate-400">{t.incidentsPage.subtitle}</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-900 rounded-md border border-slate-800">
              <span className={`w-2 h-2 rounded-full ${isLive ? 'bg-green-500 animate-pulse' : 'bg-slate-500'}`} />
              <span className="text-sm font-medium text-slate-300">{isLive ? t.incidentsPage.liveUpdates : t.incidentsPage.paused}</span>
            </div>
            <button 
              onClick={() => setIsLive(!isLive)}
              className="p-2 bg-slate-800 text-slate-400 hover:text-white rounded-md border border-slate-700 transition-colors"
              title={isLive ? "Pause Updates" : "Resume Updates"}
            >
              {isLive ? <Activity className="w-4 h-4" /> : <RefreshCw className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </ScrollReveal>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <ScrollReveal delay={0.1} direction="up">
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-lg">
            <div className="text-slate-400 text-sm mb-1">{t.incidentsPage.stats.total}</div>
            <div className="text-2xl font-bold text-white">{stats.total}</div>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.2} direction="up">
          <div className="bg-red-900/10 border border-red-900/30 p-4 rounded-lg">
            <div className="text-red-400 text-sm mb-1">{t.incidentsPage.stats.critical}</div>
            <div className="text-2xl font-bold text-red-500">{stats.critical}</div>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.3} direction="up">
          <div className="bg-blue-900/10 border border-blue-900/30 p-4 rounded-lg">
            <div className="text-blue-400 text-sm mb-1">{t.incidentsPage.stats.active}</div>
            <div className="text-2xl font-bold text-blue-500">{stats.open}</div>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.4} direction="up">
          <div className="bg-green-900/10 border border-green-900/30 p-4 rounded-lg">
            <div className="text-green-400 text-sm mb-1">{t.incidentsPage.stats.mitigated}</div>
            <div className="text-2xl font-bold text-green-500">{stats.mitigated}</div>
          </div>
        </ScrollReveal>
      </div>

      {/* Filters & Controls */}
      <ScrollReveal delay={0.5} direction="up">
        <div className="flex flex-col md:flex-row gap-4 bg-slate-900/50 p-4 rounded-lg border border-slate-800">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder={t.incidentsPage.searchPlaceholder} 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-md pl-10 pr-4 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          <div className="flex gap-2">
            <select 
              value={filterSeverity}
              onChange={(e) => setFilterSeverity(e.target.value)}
              className="bg-slate-900 border border-slate-700 rounded-md px-3 py-2 text-white focus:outline-none focus:border-blue-500 cursor-pointer"
            >
              <option value="All">{t.incidentsPage.filters.allSeverities}</option>
              <option value="CRITICAL">Critical</option>
              <option value="HIGH">High</option>
              <option value="MEDIUM">Medium</option>
              <option value="LOW">Low</option>
            </select>
            <select 
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="bg-slate-900 border border-slate-700 rounded-md px-3 py-2 text-white focus:outline-none focus:border-blue-500 cursor-pointer"
            >
              <option value="All">{t.incidentsPage.filters.allStatuses}</option>
              <option value="Open">Open</option>
              <option value="Investigating">Investigating</option>
              <option value="Mitigated">Mitigated</option>
              <option value="Closed">Closed</option>
            </select>
          </div>
        </div>
      </ScrollReveal>

      {/* Incidents List */}
      <div className="space-y-3">
        {filteredIncidents.map((incident, index) => (
          <ScrollReveal key={incident.id} delay={0.6 + (index * 0.1)} direction="left">
            <div className="group bg-slate-900 border border-slate-800 rounded-lg p-5 flex flex-col md:flex-row items-start md:items-center justify-between hover:border-slate-700 transition-all hover:shadow-lg hover:shadow-slate-900/50">
              <div className="flex items-start space-x-4 mb-4 md:mb-0">
                 <div className={`p-3 rounded-full mt-1 ${
                   incident.severity === 'CRITICAL' ? 'bg-red-900/20 text-red-500 animate-pulse' : 
                   incident.severity === 'HIGH' ? 'bg-orange-900/20 text-orange-500' : 
                   incident.severity === 'MEDIUM' ? 'bg-yellow-900/20 text-yellow-500' :
                   'bg-blue-900/20 text-blue-500'
                 }`}>
                   <ShieldAlert className="h-6 w-6" />
                 </div>
                 <div>
                   <div className="flex items-center gap-3 mb-1">
                     <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">{incident.type}</h3>
                     <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${
                       incident.severity === 'CRITICAL' ? 'border-red-900 bg-red-900/10 text-red-500' :
                       incident.severity === 'HIGH' ? 'border-orange-900 bg-orange-900/10 text-orange-500' :
                       incident.severity === 'MEDIUM' ? 'border-yellow-900 bg-yellow-900/10 text-yellow-500' :
                       'border-blue-900 bg-blue-900/10 text-blue-500'
                     }`}>
                       {incident.severity}
                     </span>
                   </div>
                   <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-400">
                     <span className="font-mono text-slate-500">{incident.id}</span>
                     <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {incident.timestamp}</span>
                     <span className="text-slate-500">{t.incidentsPage.list.target}: <span className="text-slate-300">{incident.target}</span></span>
                   </div>
                 </div>
              </div>
              
              <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                 <span className={`px-3 py-1 rounded-full text-xs font-medium border flex items-center gap-1.5 ${
                   incident.status === 'Open' ? 'border-red-500/30 text-red-400 bg-red-500/10' :
                   incident.status === 'Investigating' ? 'border-blue-500/30 text-blue-400 bg-blue-500/10' :
                   incident.status === 'Mitigated' ? 'border-green-500/30 text-green-400 bg-green-500/10' :
                   'border-slate-600 text-slate-400 bg-slate-800'
                 }`}>
                   <span className={`w-1.5 h-1.5 rounded-full ${
                      incident.status === 'Open' ? 'bg-red-500' :
                      incident.status === 'Investigating' ? 'bg-blue-500' :
                      incident.status === 'Mitigated' ? 'bg-green-500' :
                      'bg-slate-500'
                   }`} />
                   {incident.status}
                 </span>
                 
                 <div className="flex items-center gap-2">
                   {incident.status === 'Open' && (
                     <button 
                       onClick={() => handleQuickAction(incident.id, 'block')}
                       className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-900/20 rounded transition-colors"
                       title="Quick Block / Mitigate"
                     >
                       <Ban className="w-4 h-4" />
                     </button>
                   )}
                   <Link 
                     href={`/incidents/${incident.id}`} 
                     className="flex items-center space-x-1 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-sm rounded transition-colors shadow-lg shadow-blue-900/20"
                   >
                     <span>{t.incidentsPage.list.details}</span>
                     <ArrowRight className="w-3 h-3" />
                   </Link>
                 </div>
              </div>
            </div>
          </ScrollReveal>
        ))}

        
        {filteredIncidents.length === 0 && (
          <div className="text-center py-12 bg-slate-900/50 rounded-lg border border-slate-800 border-dashed">
            <ShieldAlert className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-300">{t.incidentsPage.list.noIncidents}</h3>
            <p className="text-slate-500 mt-1">{t.incidentsPage.list.noIncidentsDesc}</p>
          </div>
        )}
      </div>
    </div>
  );
}
