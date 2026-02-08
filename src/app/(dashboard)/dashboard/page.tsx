"use client";

import { useState, useEffect } from 'react';
import { 
  Shield, AlertTriangle, Activity, Globe, Lock, Unlock, 
  Server, Cpu, Database, Zap, ArrowUpRight, ArrowDownRight,
  MoreHorizontal, Play, Pause, RefreshCw, Filter
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import ScrollReveal from '@/components/ScrollReveal';
import TrafficChart from '@/components/TrafficChart';
import AttackDistributionChart from '@/components/AttackDistributionChart';
import MiniGlobe from '@/components/MiniGlobe';
import Link from 'next/link';

// --- Mock Components for this page ---

const StatCard = ({ title, value, change, trend, icon: Icon, color }: any) => (
  <div 
    className="bg-slate-900 border border-slate-800 p-6 rounded-xl relative overflow-hidden group hover:border-slate-700 transition-all h-full"
  >
    <div className={`absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity ${color}`}>
      <Icon className="w-16 h-16" />
    </div>
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-lg bg-slate-950 ${color} bg-opacity-20 text-opacity-100`}>
        <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
      </div>
      {change && (
        <div className={`flex items-center text-xs font-medium px-2 py-1 rounded-full ${
          trend === 'up' ? 'bg-red-500/10 text-red-400' : 'bg-green-500/10 text-green-400'
        }`}>
          {trend === 'up' ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
          {change}
        </div>
      )}
    </div>
    <div>
      <h3 className="text-slate-400 text-sm font-medium uppercase tracking-wider">{title}</h3>
      <div className="text-3xl font-bold text-white mt-1">{value}</div>
    </div>
  </div>
);

const ActivityItem = ({ type, source, time, status }: any) => (
  <div className="flex items-center gap-3 p-3 hover:bg-slate-800/50 rounded-lg transition-colors border-b border-slate-800/50 last:border-0">
    <div className={`w-2 h-2 rounded-full ${
      status === 'blocked' ? 'bg-green-500' : 
      status === 'detected' ? 'bg-yellow-500' : 'bg-red-500'
    }`} />
    <div className="flex-1 min-w-0">
      <div className="flex justify-between items-center mb-1">
        <span className="text-sm font-medium text-white truncate">{type}</span>
        <span className="text-xs text-slate-500 font-mono">{time}</span>
      </div>
      <div className="text-xs text-slate-400 truncate">Source: <span className="font-mono text-slate-300">{source}</span></div>
    </div>
  </div>
);

export default function DashboardPage() {
  const { t } = useLanguage();
  const [loading, setLoading] = useState(true);
  const [liveMode, setLiveMode] = useState(true);
  const [stats, setStats] = useState({
    threats: 1284,
    blocked: 98.2,
    active: 42,
    bandwidth: 4.5
  });

  // Simulate Data Updates
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    
    const interval = setInterval(() => {
      if (!liveMode) return;
      setStats(prev => ({
        threats: prev.threats + Math.floor(Math.random() * 5),
        blocked: 98 + (Math.random() * 1.5),
        active: Math.floor(30 + Math.random() * 20),
        bandwidth: 4 + (Math.random() * 2)
      }));
    }, 2000);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [liveMode]);

  return (
    <div className="space-y-6 h-full flex flex-col pb-4">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">{t.dashboardPage.title}</h1>
          <p className="text-slate-400">{t.dashboardPage.systemStatus}: <span className="text-green-400 font-medium">{t.dashboardPage.operational}</span> • {t.dashboardPage.defcon}: <span className="text-yellow-400 font-bold">4</span></p>
        </div>
        
        <div className="flex items-center gap-3 bg-slate-900 p-1.5 rounded-lg border border-slate-800">
          <button 
            onClick={() => setLiveMode(!liveMode)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
              liveMode ? 'bg-green-500/10 text-green-400' : 'text-slate-400 hover:text-white'
            }`}
          >
            {liveMode ? <Activity className="w-4 h-4 animate-pulse" /> : <Pause className="w-4 h-4" />}
            {liveMode ? t.dashboardPage.liveUpdates : t.dashboardPage.paused}
          </button>
          <div className="w-px h-4 bg-slate-800" />
          <button className="p-1.5 text-slate-400 hover:text-white rounded-md hover:bg-slate-800">
            <RefreshCw className="w-4 h-4" />
          </button>
          <button className="p-1.5 text-slate-400 hover:text-white rounded-md hover:bg-slate-800">
            <Filter className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <ScrollReveal delay={0.1} direction="up">
          <StatCard 
            title={t.dashboardPage.stats.threats} 
            value={stats.threats.toLocaleString()} 
            change="+12.5%" 
            trend="up" 
            icon={Shield} 
            color="text-blue-500" 
          />
        </ScrollReveal>
        <ScrollReveal delay={0.2} direction="up">
          <StatCard 
            title={t.dashboardPage.stats.successRate} 
            value={`${stats.blocked.toFixed(1)}%`} 
            change="+0.2%" 
            trend="down" 
            icon={Lock} 
            color="text-green-500" 
          />
        </ScrollReveal>
        <ScrollReveal delay={0.3} direction="up">
          <StatCard 
            title={t.dashboardPage.stats.activeIncidents} 
            value={stats.active} 
            change="+4" 
            trend="up" 
            icon={AlertTriangle} 
            color="text-yellow-500" 
          />
        </ScrollReveal>
        <ScrollReveal delay={0.4} direction="up">
          <StatCard 
            title={t.dashboardPage.stats.networkLoad} 
            value={`${stats.bandwidth.toFixed(1)} Gbps`} 
            change="-2.1%" 
            trend="down" 
            icon={Zap} 
            color="text-purple-500" 
          />
        </ScrollReveal>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Traffic Monitor (Big) */}
        <ScrollReveal className="lg:col-span-2 h-full" delay={0.2} direction="left">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col h-[400px]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <Activity className="w-5 h-5 text-blue-500" />
                {t.dashboardPage.charts.trafficAnalysis}
              </h3>
              <select className="bg-slate-950 border border-slate-800 text-slate-300 text-sm rounded-md px-2 py-1 outline-none focus:ring-1 focus:ring-blue-500">
                <option>Last Hour</option>
                <option>Last 24 Hours</option>
                <option>Last 7 Days</option>
              </select>
            </div>
            <div className="flex-1 relative w-full">
              <TrafficChart />
            </div>
          </div>
        </ScrollReveal>

        {/* System Health & Map Teaser */}
        <div className="flex flex-col gap-6">
          {/* System Health */}
          <ScrollReveal delay={0.3} direction="right" className="flex-1">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 h-full">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Server className="w-5 h-5 text-green-500" />
                {t.dashboardPage.charts.systemResources}
              </h3>
              <div className="space-y-6">
                {[
                  { label: 'CPU Usage', value: 45, icon: Cpu, color: 'bg-blue-500' },
                  { label: 'Memory', value: 72, icon: Database, color: 'bg-yellow-500' },
                  { label: 'Disk I/O', value: 28, icon: Server, color: 'bg-green-500' }
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-slate-400 flex items-center gap-2">
                        <item.icon className="w-4 h-4" /> {item.label}
                      </span>
                      <span className="text-white font-mono">{item.value}%</span>
                    </div>
                    <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.value}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
                        className={`h-full rounded-full ${item.color}`} 
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Map Teaser */}
          <ScrollReveal delay={0.4} direction="right">
            <div className="bg-slate-900 border border-slate-800 rounded-xl relative overflow-hidden group cursor-pointer h-[240px]">
              <div className="absolute inset-0 z-0">
                <MiniGlobe />
              </div>
              
              <Link href="/threat-map" className="absolute inset-0 z-20" aria-label="Go to Threat Map"></Link>
              
              <div className="absolute top-0 left-0 right-0 p-4 z-10 bg-gradient-to-b from-slate-900/90 to-transparent">
                <div className="flex justify-between items-start">
                  <div>
                      <h3 className="text-white font-bold text-lg mb-0.5 flex items-center gap-2">
                        <Globe className="w-4 h-4 text-blue-500" /> {t.dashboardPage.charts.globalThreatMap}
                      </h3>
                      <p className="text-blue-200/70 text-xs flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                        Live 3D Visualization
                      </p>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-4 right-4 z-20">
                <button className="bg-slate-900/80 hover:bg-blue-600 text-white text-xs font-medium px-3 py-1.5 rounded-full border border-slate-700 hover:border-blue-500 backdrop-blur-sm transition-all flex items-center gap-1 shadow-lg group-hover:scale-105">
                  Open Fullscreen <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Attack Vectors */}
        <ScrollReveal delay={0.3} direction="up">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 h-[350px]">
            <h3 className="text-lg font-semibold text-white mb-4">{t.dashboardPage.charts.attackVectors}</h3>
            <div className="h-[250px] flex items-center justify-center">
              <AttackDistributionChart />
            </div>
          </div>
        </ScrollReveal>

        {/* Live Activity Feed */}
        <ScrollReveal className="lg:col-span-2" delay={0.4} direction="up">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 h-[350px] flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-white">{t.dashboardPage.charts.activityFeed}</h3>
              <span className="text-xs text-green-400 flex items-center gap-1">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" /> Live
              </span>
            </div>
            <div className="flex-1 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-800">
              <div className="space-y-1">
                {[
                  { type: 'SQL Injection Blocked', source: '192.168.1.105 (CN)', time: 'Just now', status: 'blocked' },
                  { type: 'XSS Attempt Detected', source: '45.22.19.11 (RU)', time: '2s ago', status: 'detected' },
                  { type: 'Port Scan Detected', source: '10.0.0.5 (US)', time: '15s ago', status: 'detected' },
                  { type: 'Malware Signature Match', source: 'Internal Network', time: '42s ago', status: 'critical' },
                  { type: 'Login Failure (Root)', source: '172.16.0.1 (DE)', time: '1m ago', status: 'blocked' },
                  { type: 'DDoS Traffic Spike', source: 'Multiple Sources', time: '2m ago', status: 'critical' },
                  { type: 'API Key Leak Blocked', source: 'GitHub Scanner', time: '5m ago', status: 'blocked' },
                  { type: 'Suspicious File Upload', source: 'Web Form', time: '12m ago', status: 'detected' },
                ].map((log, i) => (
                  <ActivityItem key={i} {...log} />
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>

      </div>
    </div>
  );
}
