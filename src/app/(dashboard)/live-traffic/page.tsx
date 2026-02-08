"use client";

import { useState, useEffect, useRef } from 'react';
import { 
  Activity, Globe, Shield, Wifi, ArrowUpRight, ArrowDownRight, 
  Server, Zap, Clock, AlertTriangle, CheckCircle, XCircle 
} from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

// Types
interface LogEntry {
  id: string;
  timestamp: string;
  ip: string;
  method: string;
  path: string;
  status: number;
  latency: number;
  country: string;
  type: 'allow' | 'block' | 'warn';
}

interface GeoStat {
  country: string;
  code: string;
  count: number;
  percentage: number;
}

export default function LiveTrafficPage() {
  // --- State ---
  const [isPaused, setIsPaused] = useState(false);
  const [stats, setStats] = useState({
    rps: 0,
    bandwidth: 0,
    latency: 0,
    errorRate: 0,
  });
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [geoStats, setGeoStats] = useState<GeoStat[]>([
    { country: 'United States', code: 'US', count: 450, percentage: 35 },
    { country: 'Germany', code: 'DE', count: 210, percentage: 18 },
    { country: 'China', code: 'CN', count: 150, percentage: 12 },
    { country: 'Brazil', code: 'BR', count: 98, percentage: 8 },
    { country: 'Indonesia', code: 'ID', count: 85, percentage: 7 },
  ]);
  
  // Chart Data State
  const [chartData, setChartData] = useState({
    labels: Array.from({ length: 30 }, (_, i) => i.toString()),
    datasets: [
      {
        label: 'Allowed Traffic',
        data: Array.from({ length: 30 }, () => 0),
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        tension: 0.4,
        fill: true,
      },
      {
        label: 'Blocked Attacks',
        data: Array.from({ length: 30 }, () => 0),
        borderColor: 'rgb(239, 68, 68)',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        tension: 0.4,
        fill: true,
      },
    ],
  });

  const scrollRef = useRef<HTMLDivElement>(null);

  // --- Simulation Logic ---
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('en-US', { hour12: false });

      // 1. Generate new stats
      const newRps = Math.floor(Math.random() * 200) + 800; // 800-1000 RPS
      const newBandwidth = (Math.random() * 5 + 45).toFixed(1); // 45-50 MB/s
      const newLatency = Math.floor(Math.random() * 20) + 40; // 40-60ms
      const newErrorRate = (Math.random() * 0.5).toFixed(2); // 0-0.5%

      setStats({
        rps: newRps,
        bandwidth: parseFloat(newBandwidth),
        latency: newLatency,
        errorRate: parseFloat(newErrorRate),
      });

      // 2. Generate new log entry
      const methods = ['GET', 'POST', 'PUT', 'DELETE'];
      const paths = ['/api/v1/users', '/auth/login', '/dashboard', '/api/data', '/static/js/main.js'];
      const statuses = [200, 200, 200, 201, 304, 401, 403, 500];
      const countries = ['US', 'DE', 'CN', 'BR', 'ID', 'RU', 'IN'];
      
      const isAttack = Math.random() > 0.85;
      const status = isAttack ? (Math.random() > 0.5 ? 403 : 401) : statuses[Math.floor(Math.random() * statuses.length)];
      const type = isAttack ? 'block' : (status >= 400 ? 'warn' : 'allow');
      
      const newLog: LogEntry = {
        id: Math.random().toString(36).substr(2, 9),
        timestamp: timeStr,
        ip: `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
        method: methods[Math.floor(Math.random() * methods.length)],
        path: paths[Math.floor(Math.random() * paths.length)],
        status: status,
        latency: Math.floor(Math.random() * 100) + 10,
        country: countries[Math.floor(Math.random() * countries.length)],
        type: type,
      };

      setLogs(prev => [newLog, ...prev].slice(0, 50));

      // 3. Update Chart
      setChartData(prev => {
        const newLabels = [...prev.labels.slice(1), timeStr];
        const newAllowed = [...prev.datasets[0].data.slice(1), isAttack ? newRps * 0.2 : newRps];
        const newBlocked = [...prev.datasets[1].data.slice(1), isAttack ? Math.floor(Math.random() * 100) + 50 : Math.floor(Math.random() * 20)];

        return {
          labels: newLabels,
          datasets: [
            { ...prev.datasets[0], data: newAllowed },
            { ...prev.datasets[1], data: newBlocked },
          ],
        };
      });

    }, 1000);

    return () => clearInterval(interval);
  }, [isPaused]);

  // --- Render ---
  return (
    <div className="space-y-6 flex-1 flex flex-col pb-4">
      {/* Header & Controls */}
      <ScrollReveal direction="down">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Activity className="w-6 h-6 text-green-500" />
              Live Traffic Monitor
            </h2>
            <p className="text-slate-400">Real-time network traffic analysis and threat detection</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center space-x-2 text-sm bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
              <div className="flex items-center"><div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div> Allowed</div>
              <div className="w-px h-4 bg-slate-700"></div>
              <div className="flex items-center"><div className="w-2 h-2 bg-red-500 rounded-full mr-2 animate-pulse"></div> Blocked</div>
            </div>
            <button 
              onClick={() => setIsPaused(!isPaused)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                isPaused ? 'bg-yellow-600 hover:bg-yellow-500 text-white' : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
              }`}
            >
              {isPaused ? 'Resume' : 'Pause'}
            </button>
          </div>
        </div>
      </ScrollReveal>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <ScrollReveal delay={0.1} direction="up">
          <StatCard 
            title="Requests / sec" 
            value={stats.rps} 
            unit="req/s"
            icon={<Zap className="w-5 h-5 text-yellow-500" />}
            trend={12}
            color="yellow"
          />
        </ScrollReveal>
        <ScrollReveal delay={0.2} direction="up">
          <StatCard 
            title="Bandwidth" 
            value={stats.bandwidth} 
            unit="MB/s"
            icon={<Wifi className="w-5 h-5 text-blue-500" />}
            trend={5}
            color="blue"
          />
        </ScrollReveal>
        <ScrollReveal delay={0.3} direction="up">
          <StatCard 
            title="Avg Latency" 
            value={stats.latency} 
            unit="ms"
            icon={<Clock className="w-5 h-5 text-purple-500" />}
            trend={-2}
            color="purple"
            inverseTrend
          />
        </ScrollReveal>
        <ScrollReveal delay={0.4} direction="up">
          <StatCard 
            title="Error Rate" 
            value={stats.errorRate} 
            unit="%"
            icon={<AlertTriangle className="w-5 h-5 text-red-500" />}
            trend={0.1}
            color="red"
            inverseTrend
          />
        </ScrollReveal>
      </div>

      {/* Main Visuals Area */}
      <div className="flex flex-col lg:flex-row gap-6 min-h-[400px]">
        {/* Traffic Chart */}
        <ScrollReveal className="lg:col-span-2 flex-1" delay={0.5} direction="left">
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6 shadow-lg h-full">
            <div className="h-full w-full">
              <Line 
                data={chartData} 
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  animation: { duration: 0 }, // Disable animation for performance
                  plugins: {
                    legend: { display: false },
                    tooltip: {
                      mode: 'index',
                      intersect: false,
                      backgroundColor: 'rgba(15, 23, 42, 0.9)',
                      titleColor: '#f8fafc',
                      bodyColor: '#cbd5e1',
                      borderColor: '#334155',
                      borderWidth: 1
                    }
                  },
                  scales: {
                    y: {
                      grid: { color: '#1e293b' },
                      ticks: { color: '#94a3b8' }
                    },
                    x: {
                      display: false // Hide x-axis labels for cleaner look
                    }
                  },
                  interaction: {
                    mode: 'nearest',
                    axis: 'x',
                    intersect: false
                  }
                }} 
              />
            </div>
          </div>
        </ScrollReveal>

        {/* Geo Distribution */}
        <ScrollReveal className="lg:w-80" delay={0.6} direction="right">
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6 shadow-lg flex flex-col h-full">
            <h3 className="text-lg font-medium text-white mb-4 flex items-center">
              <Globe className="w-5 h-5 mr-2 text-blue-500" />
              Top Sources
            </h3>
            <div className="flex-1 space-y-4 overflow-y-auto pr-2 custom-scrollbar">
              {geoStats.map((geo, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-300 flex items-center">
                      <span className="w-6 font-mono text-slate-500 text-xs">{geo.code}</span>
                      {geo.country}
                    </span>
                    <span className="text-slate-400">{geo.count.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-1.5">
                    <div 
                      className="bg-blue-600 h-1.5 rounded-full transition-all duration-500" 
                      style={{ width: `${geo.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-slate-800 text-center">
              <button className="text-xs text-blue-400 hover:text-blue-300 transition-colors">View Full Map</button>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Recent Logs */}
      <ScrollReveal delay={0.7} direction="up" className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 bg-slate-900 border border-slate-800 rounded-lg overflow-hidden shadow-lg flex flex-col">
          <div className="px-6 py-4 border-b border-slate-800 bg-slate-900/50 flex justify-between items-center">
            <h3 className="text-lg font-medium text-white flex items-center">
              <Server className="w-5 h-5 mr-2 text-slate-400" />
              Live Access Log
            </h3>
            <span className="text-xs font-mono text-slate-500 animate-pulse">● LIVE</span>
          </div>
          <div className="flex-1 overflow-auto" ref={scrollRef}>
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-950 text-slate-400 text-xs uppercase sticky top-0 z-10">
                <tr>
                  <th className="px-6 py-3 font-medium">Timestamp</th>
                  <th className="px-6 py-3 font-medium">Method</th>
                  <th className="px-6 py-3 font-medium">Path</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                  <th className="px-6 py-3 font-medium">IP Address</th>
                  <th className="px-6 py-3 font-medium">Latency</th>
                  <th className="px-6 py-3 font-medium">Location</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {logs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-800/50 transition-colors font-mono text-sm">
                    <td className="px-6 py-2.5 text-slate-400">{log.timestamp}</td>
                    <td className="px-6 py-2.5">
                      <span className={`font-bold ${
                        log.method === 'GET' ? 'text-blue-400' : 
                        log.method === 'POST' ? 'text-green-400' : 
                        log.method === 'DELETE' ? 'text-red-400' : 'text-yellow-400'
                      }`}>{log.method}</span>
                    </td>
                    <td className="px-6 py-2.5 text-slate-300 max-w-[200px] truncate" title={log.path}>{log.path}</td>
                    <td className="px-6 py-2.5">
                      <span className={`px-2 py-0.5 rounded text-xs ${
                        log.status >= 500 ? 'bg-red-900/30 text-red-500' :
                        log.status >= 400 ? 'bg-yellow-900/30 text-yellow-500' :
                        log.status >= 300 ? 'bg-blue-900/30 text-blue-500' :
                        'bg-green-900/30 text-green-500'
                      }`}>
                        {log.status}
                      </span>
                    </td>
                    <td className="px-6 py-2.5 text-slate-400">{log.ip}</td>
                    <td className="px-6 py-2.5 text-slate-400">{log.latency}ms</td>
                    <td className="px-6 py-2.5 text-slate-400">{log.country}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}

// Sub-component for Stats Card
function StatCard({ title, value, unit, icon, trend, color, inverseTrend = false }: any) {
  const isPositive = trend > 0;
  const isGood = inverseTrend ? !isPositive : isPositive;
  
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-lg p-5 shadow-lg">
      <div className="flex justify-between items-start mb-2">
        <div className="p-2 bg-slate-800 rounded-lg border border-slate-700/50">
          {icon}
        </div>
        <div className={`flex items-center text-xs font-medium px-2 py-1 rounded ${
          isGood ? 'bg-green-900/20 text-green-500' : 'bg-red-900/20 text-red-500'
        }`}>
          {isPositive ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
          {Math.abs(trend)}%
        </div>
      </div>
      <div className="mt-2">
        <h4 className="text-slate-400 text-sm font-medium">{title}</h4>
        <div className="flex items-baseline mt-1">
          <span className="text-2xl font-bold text-white mr-1">
            {typeof value === 'number' ? value.toLocaleString() : value}
          </span>
          <span className="text-xs text-slate-500">{unit}</span>
        </div>
      </div>
    </div>
  );
}
