"use client";

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  ShieldAlert, Clock, Activity, Lock, Globe, FileCode, Terminal, 
  CheckCircle, AlertTriangle, ArrowLeft, Server, Network, User,
  Cpu, Ban, Play, FileText
} from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';

// Mock Data Generator
const getMockIncident = (id: string) => {
  return {
    id: id,
    type: 'SQL Injection Campaign',
    status: 'Open',
    severity: 'HIGH',
    description: 'Detected multiple SQL injection attempts targeting the login endpoint. The payloads attempt to bypass authentication using standard tautologies.',
    target: {
      name: 'Auth-Service-01',
      ip: '10.0.0.15',
      type: 'Web Server',
      os: 'Ubuntu 22.04 LTS'
    },
    attacker: {
      ip: '185.244.12.45',
      location: 'Moscow, Russia',
      asn: 'AS12345 (BadISP Ltd)',
      reputation: 'Malicious (Score: 85/100)'
    },
    timeline: [
      { time: '10:21:40', event: 'Initial probe detected', type: 'info' },
      { time: '10:21:41', event: 'Signature matched (SQLi-Auth-Bypass)', type: 'warning' },
      { time: '10:21:41', event: 'WAF Rule triggered (Block-SQLi)', type: 'critical' },
      { time: '10:21:42', event: 'IP 185.244.12.45 temporarily blocked', type: 'action' },
      { time: '10:21:43', event: 'Security Alert dispatched to SOC', type: 'info' },
    ],
    payload: "POST /login.php\nusername=admin' OR 1=1-- -",
    evidence: {
      request: "POST /login.php HTTP/1.1\nHost: example.com\nUser-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36\nContent-Type: application/x-www-form-urlencoded\n\nusername=admin' OR 1=1-- -&password=random",
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
        "X-Forwarded-For": "185.244.12.45"
      }
    }
  };
};

export default function IncidentDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  
  const [incident, setIncident] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [showToast, setShowToast] = useState<{message: string, type: 'success' | 'error'} | null>(null);

  useEffect(() => {
    // Simulate data fetching
    if (id) {
      setTimeout(() => {
        setIncident(getMockIncident(id));
        setLoading(false);
      }, 500);
    }
  }, [id]);

  const handleAction = (action: string) => {
    setShowToast({ message: `Executing: ${action}...`, type: 'success' });
    
    setTimeout(() => {
      if (action === 'Block IP Globally') {
         setIncident((prev: any) => ({
           ...prev, 
           timeline: [{ time: new Date().toLocaleTimeString(), event: 'Manual Action: IP Blocked Globally', type: 'action' }, ...prev.timeline]
         }));
      } else if (action === 'Resolve Incident') {
         setIncident((prev: any) => ({ ...prev, status: 'Mitigated' }));
      }
      
      setShowToast({ message: `Action "${action}" completed successfully`, type: 'success' });
      setTimeout(() => setShowToast(null), 3000);
    }, 1500);
  };

  if (loading) {
    return <div className="p-12 text-center text-slate-500">Loading incident data...</div>;
  }

  if (!incident) {
    return <div className="p-12 text-center text-red-500">Incident not found</div>;
  }

  return (
    <div className="space-y-6 max-w-6xl mx-auto relative">
      {/* Toast */}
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
            <button 
              onClick={() => router.back()}
              className="flex items-center text-slate-400 hover:text-white mb-2 text-sm transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-1" /> Back to Incidents
            </button>
            <div className="flex items-center gap-3">
              <h2 className="text-3xl font-bold text-white">{incident.type}</h2>
              <span className={`px-3 py-1 rounded-full text-sm font-bold border ${
                incident.severity === 'CRITICAL' ? 'bg-red-900/30 text-red-500 border-red-900' :
                incident.severity === 'HIGH' ? 'bg-orange-900/30 text-orange-500 border-orange-900' :
                'bg-blue-900/30 text-blue-500 border-blue-900'
              }`}>
                {incident.severity}
              </span>
            </div>
            <p className="text-slate-400 font-mono text-sm mt-1">{incident.id} • Detected {incident.timeline[0].time}</p>
          </div>
          
          <div className="flex items-center gap-3">
             <div className={`px-4 py-2 rounded-md border flex items-center ${
               incident.status === 'Mitigated' ? 'bg-green-900/20 border-green-900 text-green-400' :
               'bg-red-900/20 border-red-900 text-red-400'
             }`}>
               <Activity className="w-4 h-4 mr-2" />
               <span className="font-medium">{incident.status}</span>
             </div>
          </div>
        </div>
      </ScrollReveal>

      {/* Navigation Tabs */}
      <ScrollReveal direction="right" delay={0.2}>
        <div className="border-b border-slate-800 flex gap-6">
          {['overview', 'timeline', 'evidence'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-sm font-medium capitalize transition-colors relative ${
                activeTab === tab ? 'text-blue-400' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-400 rounded-t-full" />
              )}
            </button>
          ))}
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content Area */}
        <ScrollReveal direction="up" delay={0.3} className="lg:col-span-2 space-y-6">
          
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Description */}
              <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
                <h3 className="text-lg font-medium text-white mb-3">Incident Description</h3>
                <p className="text-slate-300 leading-relaxed">{incident.description}</p>
              </div>

              {/* Target & Attacker Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-900 border border-slate-800 rounded-lg p-5">
                  <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4 flex items-center">
                    <Server className="w-4 h-4 mr-2" /> Target Asset
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Name</span>
                      <span className="text-white font-medium">{incident.target.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">IP Address</span>
                      <span className="text-white font-mono">{incident.target.ip}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Type</span>
                      <span className="text-white">{incident.target.type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">OS</span>
                      <span className="text-white text-sm bg-slate-800 px-2 py-0.5 rounded">{incident.target.os}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-lg p-5">
                  <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4 flex items-center">
                    <Globe className="w-4 h-4 mr-2" /> Attacker Source
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-slate-400">IP Address</span>
                      <span className="text-red-400 font-mono font-bold">{incident.attacker.ip}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Location</span>
                      <span className="text-white">{incident.attacker.location}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Network</span>
                      <span className="text-white text-xs truncate max-w-[150px]" title={incident.attacker.asn}>{incident.attacker.asn}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Reputation</span>
                      <span className="text-red-500 text-sm font-bold">{incident.attacker.reputation}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'timeline' && (
            <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
              <h3 className="text-lg font-medium text-white mb-6 flex items-center">
                <Clock className="w-5 h-5 mr-2 text-blue-500" /> Event Timeline
              </h3>
              <div className="relative border-l-2 border-slate-800 ml-3 space-y-8">
                {incident.timeline.map((item: any, index: number) => (
                  <div key={index} className="relative pl-8 group">
                    <div className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 transition-colors ${
                      item.type === 'critical' ? 'bg-slate-900 border-red-500' :
                      item.type === 'action' ? 'bg-green-500 border-green-500' :
                      item.type === 'warning' ? 'bg-slate-900 border-yellow-500' :
                      'bg-slate-900 border-blue-500'
                    }`}></div>
                    <div>
                      <span className="text-xs font-mono text-slate-500 mb-1 block">{item.time}</span>
                      <p className={`text-sm font-medium ${
                        item.type === 'critical' ? 'text-red-400' :
                        item.type === 'action' ? 'text-green-400' :
                        'text-slate-200'
                      }`}>
                        {item.event}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'evidence' && (
            <div className="space-y-6">
               <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
                <h3 className="text-lg font-medium text-white mb-4 flex items-center">
                  <FileCode className="w-5 h-5 mr-2 text-yellow-500" /> Malicious Payload
                </h3>
                <div className="bg-slate-950 p-4 rounded border border-slate-800 font-mono text-sm text-red-400 whitespace-pre-wrap overflow-x-auto">
                  {incident.payload}
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
                <h3 className="text-lg font-medium text-white mb-4 flex items-center">
                  <Terminal className="w-5 h-5 mr-2 text-slate-500" /> Full HTTP Request
                </h3>
                <div className="bg-slate-950 p-4 rounded border border-slate-800 font-mono text-xs text-slate-300 whitespace-pre-wrap overflow-x-auto">
                  {incident.evidence.request}
                </div>
              </div>
            </div>
          )}
        </ScrollReveal>

        {/* Sidebar Actions */}
        <ScrollReveal direction="left" delay={0.4} className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6 sticky top-6">
            <h3 className="text-lg font-medium text-white mb-4 flex items-center">
              <ShieldAlert className="w-5 h-5 mr-2 text-red-500" /> Response Actions
            </h3>
            
            <div className="space-y-3">
              <button 
                onClick={() => handleAction('Block IP Globally')}
                className="w-full py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-md border border-slate-700 transition-colors flex items-center justify-center group"
              >
                <Ban className="w-4 h-4 mr-2 text-slate-400 group-hover:text-red-400" />
                Block IP Globally
              </button>
              
              <button 
                onClick={() => handleAction('Block ASN')}
                className="w-full py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-md border border-slate-700 transition-colors flex items-center justify-center group"
              >
                <Network className="w-4 h-4 mr-2 text-slate-400 group-hover:text-orange-400" />
                Block ASN
              </button>

              <div className="h-px bg-slate-800 my-4"></div>

              {incident.status !== 'Mitigated' ? (
                <button 
                  onClick={() => handleAction('Resolve Incident')}
                  className="w-full py-2.5 px-4 bg-green-600 hover:bg-green-500 text-white rounded-md transition-colors flex items-center justify-center font-medium shadow-lg shadow-green-900/20"
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Mark as Resolved
                </button>
              ) : (
                <div className="w-full py-2.5 px-4 bg-green-900/20 border border-green-900 text-green-500 rounded-md flex items-center justify-center font-medium">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Resolved
                </div>
              )}
            </div>

            <div className="mt-6 pt-6 border-t border-slate-800">
              <h4 className="text-sm font-medium text-slate-400 mb-3">Associated Rules</h4>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 bg-slate-800 rounded text-xs text-slate-300 border border-slate-700">WAF-SQLi-101</span>
                <span className="px-2 py-1 bg-slate-800 rounded text-xs text-slate-300 border border-slate-700">Rate-Limit-Auth</span>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
