"use client";

import { useState } from 'react';
import { Play, Pause, AlertTriangle, CheckCircle, Clock, ShieldAlert, Terminal, Activity, ChevronRight, XCircle, RotateCcw } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';

// Initial Mock Data
const initialIncidents = [
  { id: 'INC-2024-001', type: 'DDoS Attack', target: '10.0.0.15', severity: 'Critical', status: 'Mitigating' },
  { id: 'INC-2024-003', type: 'Malware Detected', target: 'Endpoint-Alpha', severity: 'High', status: 'Analyzing' },
];

const initialPlaybooks = [
  { id: 'PB-01', name: 'Auto-Block Malicious IP', description: 'Blocks IPs with high confidence threat score', status: 'Active', executions: 124 },
  { id: 'PB-02', name: 'Isolate Compromised Host', description: 'Disconnects network adapter for infected hosts', status: 'Active', executions: 3 },
  { id: 'PB-03', name: 'Suspicious Login Lockout', description: 'Locks account after 5 failed attempts', status: 'Paused', executions: 45 },
];

const initialLogs = [
  { id: 1, action: 'Blocked IP 192.168.1.105', trigger: 'Rule R-1002', time: '2 mins ago', status: 'Success' },
  { id: 2, action: 'Isolated Host SRV-004', trigger: 'Manual Override', time: '15 mins ago', status: 'Success' },
  { id: 3, action: 'Sent Alert Email', trigger: 'Policy Violation', time: '1 hour ago', status: 'Success' },
  { id: 4, action: 'Restart Web Service', trigger: 'Health Check', time: '2 hours ago', status: 'Failed' },
  { id: 5, action: 'Blocked IP 45.33.22.11', trigger: 'Rule R-1001', time: '3 hours ago', status: 'Success' },
];

export default function ResponsePage() {
  const [incidents, setIncidents] = useState(initialIncidents);
  const [playbooks, setPlaybooks] = useState(initialPlaybooks);
  const [logs, setLogs] = useState(initialLogs);
  const [isLockdown, setIsLockdown] = useState(false);
  const [historyLoaded, setHistoryLoaded] = useState(false);

  // Helper to add a new log entry
  const addLog = (action: string, trigger: string, status: 'Success' | 'Failed' = 'Success') => {
    const newLog = {
      id: Date.now(),
      action,
      trigger,
      time: 'Just now',
      status
    };
    setLogs(prev => [newLog, ...prev]);
  };

  // 1. Emergency Lockdown Handler
  const handleLockdown = () => {
    const newState = !isLockdown;
    setIsLockdown(newState);
    addLog(
      newState ? 'Initiated Emergency Lockdown' : 'Deactivated Emergency Lockdown',
      'Manual Admin Action',
      'Success'
    );
    
    // Simulate system-wide effect
    if (newState) {
      setIncidents(prev => prev.map(inc => ({ ...inc, status: 'Contained' })));
    }
  };

  // 2. Incident Resolution Handler
  const handleResolveIncident = (id: string) => {
    setIncidents(prev => prev.filter(inc => inc.id !== id));
    addLog(`Resolved Incident ${id}`, 'Manual Resolution', 'Success');
  };

  // 3. Playbook Handlers
  const handleRunPlaybook = (id: string, name: string) => {
    setPlaybooks(prev => prev.map(pb => 
      pb.id === id ? { ...pb, executions: pb.executions + 1 } : pb
    ));
    addLog(`Executed Playbook: ${name}`, 'Manual Trigger', 'Success');
  };

  const handleTogglePlaybook = (id: string) => {
    setPlaybooks(prev => prev.map(pb => {
      if (pb.id === id) {
        const newStatus = pb.status === 'Active' ? 'Paused' : 'Active';
        addLog(`${newStatus === 'Active' ? 'Enabled' : 'Paused'} Playbook: ${pb.name}`, 'Configuration Change', 'Success');
        return { ...pb, status: newStatus };
      }
      return pb;
    }));
  };

  // 4. Load History Handler
  const handleLoadHistory = () => {
    if (historyLoaded) return;
    const olderLogs = [
      { id: 101, action: 'System Backup', trigger: 'Scheduled Task', time: '1 day ago', status: 'Success' },
      { id: 102, action: 'Failed Login Block', trigger: 'Auth Policy', time: '1 day ago', status: 'Success' },
      { id: 103, action: 'Database Optimization', trigger: 'Maintenance', time: '2 days ago', status: 'Success' },
    ];
    setLogs(prev => [...prev, ...olderLogs]);
    setHistoryLoaded(true);
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <ScrollReveal direction="down">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-white">Response Center</h2>
            <p className="text-slate-400">Manage automated playbooks and manual interventions</p>
          </div>
          <div className="flex space-x-2">
            <button 
              onClick={handleLockdown}
              className={`px-4 py-2 rounded-md transition-all flex items-center gap-2 font-semibold ${
                isLockdown 
                  ? 'bg-red-600 text-white animate-pulse shadow-[0_0_15px_rgba(220,38,38,0.7)]' 
                  : 'bg-red-600/20 text-red-500 border border-red-600/50 hover:bg-red-600/30'
              }`}
            >
              <ShieldAlert className="w-4 h-4" />
              <span>{isLockdown ? 'LOCKDOWN ACTIVE' : 'Emergency Lockdown'}</span>
            </button>
          </div>
        </div>
      </ScrollReveal>

      {/* Lockdown Alert Banner */}
      {isLockdown && (
        <ScrollReveal direction="down" delay={0.1}>
          <div className="bg-red-900/20 border border-red-500/50 rounded-lg p-4 flex items-center gap-3 animate-in fade-in slide-in-from-top-4">
            <AlertTriangle className="w-6 h-6 text-red-500" />
            <div>
              <h3 className="font-bold text-red-500">System Under Lockdown</h3>
              <p className="text-sm text-red-400">All non-essential traffic is being blocked. Outbound connections restricted.</p>
            </div>
          </div>
        </ScrollReveal>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Active Incidents & Playbooks */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Active Response Status */}
          <ScrollReveal direction="right" delay={0.2}>
            <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5 text-blue-500" />
                Active Incidents Being Mitigated
              </h3>
              {incidents.length === 0 ? (
                <div className="text-center py-8 text-slate-500 bg-slate-800/30 rounded-lg border border-slate-800 border-dashed">
                  <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-500" />
                  <p>No active incidents requiring mitigation.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {incidents.map((inc) => (
                    <div key={inc.id} className="bg-slate-800/50 rounded-md p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center border border-slate-700 gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white">{inc.type}</span>
                          <span className={`text-xs px-2 py-0.5 rounded ${
                            inc.severity === 'Critical' ? 'bg-red-900/50 text-red-500 border border-red-900' : 'bg-orange-900/50 text-orange-500 border border-orange-900'
                          }`}>{inc.severity}</span>
                        </div>
                        <div className="text-sm text-slate-400 mt-1">Target: <span className="text-slate-300 font-mono">{inc.target}</span></div>
                      </div>
                      <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                         <div className="text-right">
                            <span className="flex items-center gap-1.5 text-blue-400 text-sm font-medium animate-pulse justify-end">
                               <div className="w-2 h-2 bg-blue-400 rounded-full" />
                               {inc.status}
                            </span>
                            <div className="text-xs text-slate-500 mt-1">{inc.id}</div>
                         </div>
                         <button 
                           onClick={() => handleResolveIncident(inc.id)}
                           className="p-2 text-slate-400 hover:text-green-500 hover:bg-green-900/20 rounded transition-colors"
                           title="Mark as Resolved"
                         >
                           <CheckCircle className="w-5 h-5" />
                         </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </ScrollReveal>

          {/* Playbooks */}
          <ScrollReveal direction="right" delay={0.3}>
            <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Terminal className="w-5 h-5 text-purple-500" />
                Response Playbooks
              </h3>
              <div className="grid gap-4">
                {playbooks.map((pb) => (
                  <div key={pb.id} className={`flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-slate-800/30 rounded-lg border transition-colors ${
                    pb.status === 'Active' ? 'border-slate-800 hover:border-slate-700' : 'border-slate-800/50 opacity-75'
                  }`}>
                    <div className="flex-1 mb-4 sm:mb-0">
                      <div className="flex items-center gap-3">
                        <h4 className="font-semibold text-white">{pb.name}</h4>
                        <button 
                          onClick={() => handleTogglePlaybook(pb.id)}
                          className={`text-xs px-2 py-0.5 rounded border cursor-pointer transition-colors ${
                            pb.status === 'Active' 
                              ? 'bg-green-900/20 text-green-500 border-green-900 hover:bg-green-900/30' 
                              : 'bg-yellow-900/20 text-yellow-500 border-yellow-900 hover:bg-yellow-900/30'
                          }`}
                        >
                          {pb.status}
                        </button>
                      </div>
                      <p className="text-sm text-slate-400 mt-1">{pb.description}</p>
                    </div>
                    <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
                       <div className="text-center">
                          <div className="text-lg font-bold text-white">{pb.executions}</div>
                          <div className="text-xs text-slate-500">Executions</div>
                       </div>
                       <div className="flex gap-2">
                         <button 
                           onClick={() => handleRunPlaybook(pb.id, pb.name)}
                           disabled={pb.status !== 'Active'}
                           className="p-2 bg-blue-600/10 text-blue-500 border border-blue-600/30 rounded hover:bg-blue-600/20 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                           title="Run Playbook Now"
                         >
                            <Play className="w-4 h-4" />
                         </button>
                         <button 
                            className="p-2 hover:bg-slate-700 rounded transition-colors text-slate-400 hover:text-white"
                            title="View Details"
                         >
                            <ChevronRight className="w-5 h-5" />
                         </button>
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Right Column: Recent Activity Log */}
        <ScrollReveal direction="left" delay={0.4} className="h-fit sticky top-6">
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-slate-400" />
                Recent Actions
              </h3>
              <span className="text-xs text-slate-500 bg-slate-800 px-2 py-1 rounded-full">{logs.length} events</span>
            </div>
            
            <div className="relative border-l border-slate-800 ml-3 space-y-6 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
              {logs.map((log) => (
                <div key={log.id} className="relative pl-6 animate-in fade-in slide-in-from-left-2 duration-300">
                  <div className={`absolute -left-1.5 top-1.5 w-3 h-3 rounded-full border-2 border-slate-900 ${
                    log.status === 'Success' ? 'bg-green-500' : 'bg-red-500'
                  }`} />
                  <div>
                    <div className="text-sm font-medium text-white">{log.action}</div>
                    <div className="text-xs text-slate-400 mt-0.5">Triggered by: {log.trigger}</div>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-xs text-slate-500">{log.time}</span>
                      <span className={`text-xs ${
                        log.status === 'Success' ? 'text-green-500' : 'text-red-500'
                      }`}>{log.status}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <button 
              onClick={handleLoadHistory}
              disabled={historyLoaded}
              className="w-full mt-6 py-2 text-sm text-slate-400 hover:text-white border border-slate-800 hover:bg-slate-800 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {historyLoaded ? 'All History Loaded' : 'View Older History'}
            </button>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
