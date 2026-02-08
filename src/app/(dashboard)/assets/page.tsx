"use client";

import { useState, useEffect, useMemo } from 'react';
import { 
  Server, CheckCircle, AlertTriangle, XCircle, HardDrive, RefreshCw, 
  Search, Filter, Grid, List, MoreVertical, Terminal, Shield, Power, 
  Activity, Cpu, Database, Wifi, Lock
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ScrollReveal from '@/components/ScrollReveal';

// --- Types ---
interface Asset {
  id: string;
  name: string;
  ip: string;
  type: 'Server' | 'Database' | 'Endpoint' | 'IoT';
  os: string;
  status: 'Healthy' | 'Warning' | 'Critical' | 'Offline';
  uptime: string;
  cpu: number;
  memory: number;
  lastSeen: string;
}

// --- Mock Data Generator ---
const generateMockAssets = (): Asset[] => [
  { id: 'SRV-001', name: 'Web Server Alpha', ip: '10.0.0.15', type: 'Server', os: 'Ubuntu 22.04', status: 'Healthy', uptime: '45d 12h', cpu: 24, memory: 45, lastSeen: 'Just now' },
  { id: 'DB-001', name: 'Primary DB Cluster', ip: '10.0.0.20', type: 'Database', os: 'CentOS 8', status: 'Healthy', uptime: '120d 5h', cpu: 65, memory: 82, lastSeen: 'Just now' },
  { id: 'LB-001', name: 'Main Load Balancer', ip: '10.0.0.5', type: 'Server', os: 'Debian 11', status: 'Warning', uptime: '15d 2h', cpu: 88, memory: 60, lastSeen: '1m ago' },
  { id: 'BCK-001', name: 'Backup Archive', ip: '10.0.0.50', type: 'Server', os: 'Ubuntu 20.04', status: 'Critical', uptime: '1h 30m', cpu: 95, memory: 98, lastSeen: '5m ago' },
  { id: 'DEV-001', name: 'Dev Environment', ip: '10.0.0.100', type: 'Server', os: 'Ubuntu 22.04', status: 'Offline', uptime: '-', cpu: 0, memory: 0, lastSeen: '2h ago' },
  { id: 'API-001', name: 'API Gateway', ip: '10.0.0.25', type: 'Server', os: 'Alpine Linux', status: 'Healthy', uptime: '88d 14h', cpu: 32, memory: 40, lastSeen: 'Just now' },
  { id: 'END-042', name: 'Workstation-HR', ip: '192.168.1.42', type: 'Endpoint', os: 'Windows 11', status: 'Healthy', uptime: '3d 4h', cpu: 12, memory: 35, lastSeen: '10m ago' },
  { id: 'IOT-Cam', name: 'Security Cam Lobby', ip: '192.168.2.10', type: 'IoT', os: 'Firmware v2.1', status: 'Healthy', uptime: '200d', cpu: 5, memory: 10, lastSeen: 'Just now' },
];

export default function AssetsPage() {
  const [assets, setAssets] = useState<Asset[]>(generateMockAssets());
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [filterType, setFilterType] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState<string | null>(null);

  // --- Real-time Simulation ---
  useEffect(() => {
    const interval = setInterval(() => {
      setAssets(prev => prev.map(asset => {
        if (asset.status === 'Offline') return asset;
        
        // Randomize stats slightly
        const newCpu = Math.max(0, Math.min(100, asset.cpu + (Math.random() * 10 - 5)));
        const newMem = Math.max(0, Math.min(100, asset.memory + (Math.random() * 10 - 5)));
        
        // Auto-update status based on load
        let newStatus = asset.status;
        if (newCpu > 90 || newMem > 95) newStatus = 'Critical';
        else if (newCpu > 70 || newMem > 80) newStatus = 'Warning';
        else if (newCpu < 70 && newMem < 80) newStatus = 'Healthy';

        return {
          ...asset,
          cpu: Math.floor(newCpu),
          memory: Math.floor(newMem),
          status: newStatus as any
        };
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // --- Handlers ---
  const handleScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      // Simulate finding a new asset
      if (Math.random() > 0.5) {
        const newAsset: Asset = {
          id: `NEW-${Math.floor(Math.random() * 999)}`,
          name: 'Discovered Device',
          ip: `10.0.0.${Math.floor(Math.random() * 255)}`,
          type: 'Endpoint',
          os: 'Unknown',
          status: 'Warning',
          uptime: '1h',
          cpu: 10,
          memory: 20,
          lastSeen: 'Just now'
        };
        setAssets(prev => [...prev, newAsset]);
      }
    }, 2000);
  };

  const handleAction = (id: string, action: string) => {
    alert(`Initiating ${action} on asset ${id}...`);
    // In a real app, this would trigger an API call
  };

  // --- Filtering ---
  const filteredAssets = useMemo(() => {
    return assets.filter(asset => {
      const matchesSearch = asset.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            asset.ip.includes(searchQuery) || 
                            asset.id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = filterStatus === 'All' || asset.status === filterStatus;
      const matchesType = filterType === 'All' || asset.type === filterType;
      return matchesSearch && matchesStatus && matchesType;
    });
  }, [assets, searchQuery, filterStatus, filterType]);

  // --- Stats Summary ---
  const stats = {
    total: assets.length,
    healthy: assets.filter(a => a.status === 'Healthy').length,
    warning: assets.filter(a => a.status === 'Warning').length,
    critical: assets.filter(a => a.status === 'Critical').length,
    offline: assets.filter(a => a.status === 'Offline').length,
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      {/* Header & Controls */}
      <ScrollReveal direction="down">
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-start md:items-center flex-col md:flex-row gap-4">
            <div>
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <Server className="w-6 h-6 text-blue-500" />
                Asset Inventory
              </h2>
              <p className="text-slate-400 text-sm">Real-time monitoring of {stats.total} registered devices</p>
            </div>
            
            <div className="flex gap-2 w-full md:w-auto">
              <button 
                onClick={handleScan}
                disabled={isScanning}
                className={`flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-all ${isScanning ? 'opacity-70 cursor-wait' : ''}`}
              >
                <RefreshCw className={`w-4 h-4 ${isScanning ? 'animate-spin' : ''}`} />
                {isScanning ? 'Scanning...' : 'Scan Network'}
              </button>
              <button className="px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 border border-slate-700 flex items-center gap-2">
                <HardDrive className="w-4 h-4" /> Add Asset
              </button>
            </div>
          </div>

          {/* Filters Bar */}
          <ScrollReveal direction="up" delay={0.2}>
            <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="flex flex-1 gap-4 w-full md:w-auto">
                <div className="relative flex-1 md:max-w-xs">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input 
                    type="text" 
                    placeholder="Search assets..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-4 py-2 text-sm text-white focus:ring-1 focus:ring-blue-500 outline-none"
                  />
                </div>
                
                <div className="flex items-center gap-2 border-l border-slate-800 pl-4">
                  <Filter className="w-4 h-4 text-slate-500" />
                  <select 
                    value={filterStatus} 
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-300 outline-none focus:border-blue-500"
                  >
                    <option value="All">All Status</option>
                    <option value="Healthy">Healthy</option>
                    <option value="Warning">Warning</option>
                    <option value="Critical">Critical</option>
                    <option value="Offline">Offline</option>
                  </select>
                  
                  <select 
                    value={filterType} 
                    onChange={(e) => setFilterType(e.target.value)}
                    className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-300 outline-none focus:border-blue-500"
                  >
                    <option value="All">All Types</option>
                    <option value="Server">Server</option>
                    <option value="Database">Database</option>
                    <option value="Endpoint">Endpoint</option>
                    <option value="IoT">IoT</option>
                  </select>
                </div>
              </div>

              <div className="flex bg-slate-950 rounded-lg p-1 border border-slate-800">
                <button 
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'}`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md transition-colors ${viewMode === 'list' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'}`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </ScrollReveal>

          {/* Stats Summary Strip */}
          <ScrollReveal direction="up" delay={0.3}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-slate-900/50 border border-slate-800 p-3 rounded-lg flex items-center gap-3">
                <div className="p-2 bg-blue-500/10 rounded-full text-blue-500"><Server className="w-4 h-4" /></div>
                <div>
                  <div className="text-xl font-bold text-white">{stats.total}</div>
                  <div className="text-xs text-slate-400">Total Assets</div>
                </div>
              </div>
              <div className="bg-slate-900/50 border border-slate-800 p-3 rounded-lg flex items-center gap-3">
                <div className="p-2 bg-green-500/10 rounded-full text-green-500"><CheckCircle className="w-4 h-4" /></div>
                <div>
                  <div className="text-xl font-bold text-white">{stats.healthy}</div>
                  <div className="text-xs text-slate-400">Healthy</div>
                </div>
              </div>
              <div className="bg-slate-900/50 border border-slate-800 p-3 rounded-lg flex items-center gap-3">
                <div className="p-2 bg-yellow-500/10 rounded-full text-yellow-500"><AlertTriangle className="w-4 h-4" /></div>
                <div>
                  <div className="text-xl font-bold text-white">{stats.warning}</div>
                  <div className="text-xs text-slate-400">Warning</div>
                </div>
              </div>
              <div className="bg-slate-900/50 border border-slate-800 p-3 rounded-lg flex items-center gap-3">
                <div className="p-2 bg-red-500/10 rounded-full text-red-500"><XCircle className="w-4 h-4" /></div>
                <div>
                  <div className="text-xl font-bold text-white">{stats.critical + stats.offline}</div>
                  <div className="text-xs text-slate-400">Critical / Offline</div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </ScrollReveal>

      {/* Content Area */}
      <ScrollReveal direction="up" delay={0.4} className="flex-1 overflow-y-auto min-h-0 pr-2">
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-6">
            <AnimatePresence>
              {filteredAssets.map((asset) => (
                <AssetCard key={asset.id} asset={asset} onAction={handleAction} />
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
            <table className="w-full text-left text-sm text-slate-400">
              <thead className="bg-slate-950 text-slate-200 uppercase font-medium">
                <tr>
                  <th className="px-6 py-4">Asset Name</th>
                  <th className="px-6 py-4">IP Address</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Resources</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {filteredAssets.map((asset) => (
                  <tr key={asset.id} className="hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-white flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${
                        asset.status === 'Critical' ? 'bg-red-500/10 text-red-500' : 'bg-slate-800 text-slate-400'
                      }`}>
                        {asset.type === 'Database' ? <Database className="w-4 h-4" /> : 
                         asset.type === 'IoT' ? <Wifi className="w-4 h-4" /> :
                         <Server className="w-4 h-4" />}
                      </div>
                      <div>
                        <div>{asset.name}</div>
                        <div className="text-xs text-slate-500">{asset.id}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-mono text-slate-300">{asset.ip}</td>
                    <td className="px-6 py-4">{asset.type}</td>
                    <td className="px-6 py-4">
                      <StatusBadge status={asset.status} />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1 w-24">
                        <div className="flex justify-between text-xs">
                          <span>CPU</span>
                          <span className={asset.cpu > 80 ? 'text-red-400' : 'text-slate-400'}>{asset.cpu}%</span>
                        </div>
                        <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${asset.cpu > 80 ? 'bg-red-500' : 'bg-blue-500'}`} style={{ width: `${asset.cpu}%` }} />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => handleAction(asset.id, 'terminal')} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white" title="SSH Terminal">
                          <Terminal className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleAction(asset.id, 'details')} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white" title="Settings">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </ScrollReveal>
    </div>
  );
}

// --- Sub-components ---

function AssetCard({ asset, onAction }: { asset: Asset, onAction: (id: string, action: string) => void }) {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={`bg-slate-900 border rounded-xl p-5 transition-all group relative overflow-hidden ${
        asset.status === 'Critical' ? 'border-red-900/50 shadow-[0_0_20px_rgba(239,68,68,0.1)]' : 
        'border-slate-800 hover:border-slate-700'
      }`}
    >
      {/* Background Pulse for Critical */}
      {asset.status === 'Critical' && (
        <div className="absolute inset-0 bg-red-500/5 animate-pulse pointer-events-none" />
      )}

      {/* Header */}
      <div className="flex justify-between items-start mb-4 relative z-10">
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded-lg transition-colors ${
             asset.status === 'Offline' ? 'bg-slate-800 text-slate-600' :
             asset.type === 'Database' ? 'bg-indigo-500/10 text-indigo-400' : 
             asset.type === 'IoT' ? 'bg-purple-500/10 text-purple-400' :
             'bg-blue-500/10 text-blue-400'
          }`}>
            {asset.type === 'Database' ? <Database className="w-5 h-5" /> : 
             asset.type === 'IoT' ? <Wifi className="w-5 h-5" /> :
             <Server className="w-5 h-5" />}
          </div>
          <div>
            <h3 className="font-bold text-white text-sm truncate max-w-[120px]" title={asset.name}>{asset.name}</h3>
            <p className="text-xs text-slate-500 font-mono">{asset.ip}</p>
          </div>
        </div>
        <div className="relative group/menu">
          <button className="text-slate-500 hover:text-white p-1">
            <MoreVertical className="w-4 h-4" />
          </button>
          {/* Dropdown Menu (Simplified for demo) */}
          <div className="absolute right-0 top-full mt-1 w-32 bg-slate-950 border border-slate-800 rounded-lg shadow-xl py-1 hidden group-hover/menu:block z-50">
            <button onClick={() => onAction(asset.id, 'reboot')} className="w-full text-left px-3 py-2 text-xs text-slate-300 hover:bg-slate-800 hover:text-white flex items-center gap-2">
              <RefreshCw className="w-3 h-3" /> Reboot
            </button>
            <button onClick={() => onAction(asset.id, 'shutdown')} className="w-full text-left px-3 py-2 text-xs text-red-400 hover:bg-slate-800 flex items-center gap-2">
              <Power className="w-3 h-3" /> Shutdown
            </button>
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className="space-y-3 relative z-10">
        <div className="flex items-center justify-between text-xs mb-2">
          <StatusBadge status={asset.status} />
          <span className="text-slate-500">{asset.uptime} uptime</span>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-800/50">
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400 flex items-center gap-1"><Cpu className="w-3 h-3" /> CPU</span>
              <span className={`font-mono ${asset.cpu > 80 ? 'text-red-400' : 'text-slate-300'}`}>{asset.cpu}%</span>
            </div>
            <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-1000 ${
                  asset.cpu > 90 ? 'bg-red-500' : asset.cpu > 70 ? 'bg-yellow-500' : 'bg-blue-500'
                }`} 
                style={{ width: `${asset.cpu}%` }} 
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400 flex items-center gap-1"><Activity className="w-3 h-3" /> MEM</span>
              <span className={`font-mono ${asset.memory > 80 ? 'text-red-400' : 'text-slate-300'}`}>{asset.memory}%</span>
            </div>
            <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-1000 ${
                  asset.memory > 90 ? 'bg-red-500' : asset.memory > 70 ? 'bg-yellow-500' : 'bg-purple-500'
                }`} 
                style={{ width: `${asset.memory}%` }} 
              />
            </div>
          </div>
        </div>
      </div>

      {/* Actions Footer */}
      <div className="mt-4 flex gap-2 relative z-10">
        <button 
          onClick={() => onAction(asset.id, 'terminal')}
          className="flex-1 py-1.5 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 rounded border border-slate-700 hover:border-slate-600 transition-all flex items-center justify-center gap-2"
        >
          <Terminal className="w-3 h-3" /> Terminal
        </button>
        <button 
          onClick={() => onAction(asset.id, 'isolate')}
          className="flex-1 py-1.5 text-xs font-medium bg-slate-800 hover:bg-red-900/30 text-slate-300 hover:text-red-400 rounded border border-slate-700 hover:border-red-800 transition-all flex items-center justify-center gap-2"
        >
          <Shield className="w-3 h-3" /> Isolate
        </button>
      </div>
    </motion.div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles = {
    Healthy: 'bg-green-500/10 text-green-500 border-green-500/20',
    Warning: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
    Critical: 'bg-red-500/10 text-red-500 border-red-500/20',
    Offline: 'bg-slate-500/10 text-slate-500 border-slate-500/20',
  };
  
  const icons = {
    Healthy: CheckCircle,
    Warning: AlertTriangle,
    Critical: XCircle,
    Offline: Power
  };

  const Icon = icons[status as keyof typeof icons] || Power;

  return (
    <span className={`px-2 py-0.5 rounded text-xs font-medium border flex items-center gap-1.5 ${(styles as any)[status]}`}>
      <Icon className="w-3 h-3" />
      {status}
    </span>
  );
}
