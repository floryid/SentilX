"use client";

import { useState, useEffect } from 'react';
import { 
  FileText, Download, Calendar, Clock, Filter, Plus, FileBarChart, 
  ChevronDown, MoreHorizontal, Search, Trash2, Check, X, AlertCircle,
  FileSpreadsheet, FileJson, RefreshCw, Mail, Shield
} from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';

// Types
type ReportStatus = 'Ready' | 'Processing' | 'Failed';
type ReportFormat = 'PDF' | 'CSV' | 'JSON';
type ReportType = 'Monthly Summary' | 'Incident Detail' | 'Weekly Brief' | 'Audit Log' | 'Threat Analysis';

interface Report {
  id: string;
  name: string;
  type: ReportType;
  date: string;
  size: string;
  format: ReportFormat;
  status: ReportStatus;
}

interface Schedule {
  id: string;
  name: string;
  frequency: 'Daily' | 'Weekly' | 'Monthly';
  nextRun: string;
  recipients: string;
  active: boolean;
  lastRun?: string;
}

// Initial Mock Data
const initialReports: Report[] = [
  { id: 'RPT-2024-10-01', name: 'Monthly Security Summary - October 2024', type: 'Monthly Summary', date: 'Oct 01, 2024', size: '2.4 MB', format: 'PDF', status: 'Ready' },
  { id: 'RPT-2024-09-28', name: 'Incident Report: DDoS Attack #INC-001', type: 'Incident Detail', date: 'Sep 28, 2024', size: '1.1 MB', format: 'PDF', status: 'Ready' },
  { id: 'RPT-2024-09-25', name: 'Weekly Threat Intelligence', type: 'Weekly Brief', date: 'Sep 25, 2024', size: '856 KB', format: 'PDF', status: 'Ready' },
  { id: 'RPT-2024-09-18', name: 'Compliance Audit Log (PCI-DSS)', type: 'Audit Log', date: 'Sep 18, 2024', size: '15.2 MB', format: 'CSV', status: 'Ready' },
  { id: 'RPT-2024-09-15', name: 'Firewall Activity Log', type: 'Threat Analysis', date: 'Sep 15, 2024', size: '45.1 MB', format: 'JSON', status: 'Ready' },
];

const initialSchedules: Schedule[] = [
  { id: 'SCH-01', name: 'Executive Monthly Brief', frequency: 'Monthly', nextRun: 'Nov 01, 2024', recipients: 'execs@sentinel-x.com', active: true, lastRun: 'Oct 01, 2024' },
  { id: 'SCH-02', name: 'Daily Intrusion Attempts', frequency: 'Daily', nextRun: 'Tomorrow, 08:00 AM', recipients: 'soc-team@sentinel-x.com', active: true, lastRun: 'Today, 08:00 AM' },
  { id: 'SCH-03', name: 'Weekly System Health', frequency: 'Weekly', nextRun: 'Mon, 09:00 AM', recipients: 'it-ops@sentinel-x.com', active: false, lastRun: 'Last Mon, 09:00 AM' },
];

export default function ReportsPage() {
  // State
  const [activeTab, setActiveTab] = useState<'generated' | 'scheduled'>('generated');
  const [reports, setReports] = useState<Report[]>(initialReports);
  const [schedules, setSchedules] = useState<Schedule[]>(initialSchedules);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('All');
  
  // Modal States
  const [isGenerateModalOpen, setIsGenerateModalOpen] = useState(false);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<string | null>(null); // Stores ID to delete
  
  // Form States
  const [newReportData, setNewReportData] = useState({ name: '', type: 'Monthly Summary', format: 'PDF' });
  const [newScheduleData, setNewScheduleData] = useState({ name: '', frequency: 'Weekly', recipients: '' });

  // Stats Calculation
  const totalSize = reports.reduce((acc, curr) => {
    const size = parseFloat(curr.size);
    const unit = curr.size.includes('MB') ? 1024 : 1; // Simplify KB/MB calc
    return acc + (size * unit);
  }, 0);
  const formattedTotalSize = totalSize > 1024 ? `${(totalSize / 1024).toFixed(1)} GB` : `${totalSize.toFixed(1)} MB`;

  // Handlers - Reports
  const handleGenerateReport = () => {
    // Simulate processing
    const newReport: Report = {
      id: `RPT-${Date.now()}`,
      name: newReportData.name || `New Report ${new Date().toLocaleDateString()}`,
      type: newReportData.type as ReportType,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      size: '0 KB',
      format: newReportData.format as ReportFormat,
      status: 'Processing'
    };

    setReports([newReport, ...reports]);
    setIsGenerateModalOpen(false);
    setNewReportData({ name: '', type: 'Monthly Summary', format: 'PDF' });

    // Simulate completion after 2 seconds
    setTimeout(() => {
      setReports(prev => prev.map(r => 
        r.id === newReport.id 
          ? { ...r, status: 'Ready', size: `${(Math.random() * 5 + 0.5).toFixed(1)} MB` } 
          : r
      ));
    }, 2000);
  };

  const handleDeleteReport = (id: string) => {
    setReports(reports.filter(r => r.id !== id));
    setIsDeleteModalOpen(null);
  };

  const handleDownload = (id: string) => {
    // In a real app, this would trigger a file download
    const report = reports.find(r => r.id === id);
    if (report) {
      alert(`Downloading ${report.name}.${report.format.toLowerCase()}...`);
    }
  };

  // Handlers - Schedules
  const handleToggleSchedule = (id: string) => {
    setSchedules(schedules.map(s => 
      s.id === id ? { ...s, active: !s.active } : s
    ));
  };

  const handleAddSchedule = () => {
    const newSchedule: Schedule = {
      id: `SCH-${Date.now()}`,
      name: newScheduleData.name || 'New Schedule',
      frequency: newScheduleData.frequency as any,
      nextRun: 'Pending...',
      recipients: newScheduleData.recipients || 'admin@sentinel-x.com',
      active: true
    };
    setSchedules([...schedules, newSchedule]);
    setIsScheduleModalOpen(false);
    setNewScheduleData({ name: '', frequency: 'Weekly', recipients: '' });
  };

  const handleDeleteSchedule = (id: string) => {
    setSchedules(schedules.filter(s => s.id !== id));
  };

  // Filtered Lists
  const filteredReports = reports.filter(r => {
    const matchesSearch = r.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterType === 'All' || r.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const filteredSchedules = schedules.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <ScrollReveal direction="down">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <FileText className="w-6 h-6 text-blue-500" />
              Reports & Analytics
            </h2>
            <p className="text-slate-400">Generate, view, and schedule security reports</p>
          </div>
          <button 
            onClick={() => setIsGenerateModalOpen(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-500 transition-all shadow-lg shadow-blue-900/20 hover:shadow-blue-900/40 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Generate New Report</span>
          </button>
        </div>
      </ScrollReveal>

      {/* Quick Stats Cards */}
      <ScrollReveal direction="up" delay={0.2}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatsCard 
            icon={<FileText className="w-6 h-6" />} 
            color="blue" 
            value={reports.length} 
            label="Total Reports" 
          />
          <StatsCard 
            icon={<Calendar className="w-6 h-6" />} 
            color="purple" 
            value={schedules.filter(s => s.active).length} 
            label="Active Schedules" 
          />
          <StatsCard 
            icon={<FileBarChart className="w-6 h-6" />} 
            color="green" 
            value={formattedTotalSize} 
            label="Storage Used" 
          />
        </div>
      </ScrollReveal>

      {/* Main Content Area */}
      <ScrollReveal direction="up" delay={0.4}>
        <div className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden min-h-[500px] shadow-xl">
        {/* Tabs */}
        <div className="flex border-b border-slate-800">
          <TabButton 
            active={activeTab === 'generated'} 
            onClick={() => setActiveTab('generated')} 
            label="Generated Reports" 
            count={reports.length}
          />
          <TabButton 
            active={activeTab === 'scheduled'} 
            onClick={() => setActiveTab('scheduled')} 
            label="Scheduled Reports" 
            count={schedules.length}
          />
        </div>

        {/* Tab Content */}
        <div className="p-6">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-md pl-10 pr-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm transition-colors"
              />
            </div>
            
            {activeTab === 'generated' && (
              <div className="flex gap-2 w-full sm:w-auto">
                <select 
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="bg-slate-800 border border-slate-700 text-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                >
                  <option value="All">All Types</option>
                  <option value="Monthly Summary">Monthly Summary</option>
                  <option value="Incident Detail">Incident Detail</option>
                  <option value="Audit Log">Audit Log</option>
                  <option value="Threat Analysis">Threat Analysis</option>
                </select>
              </div>
            )}
          </div>

          {activeTab === 'generated' ? (
            <div className="space-y-3">
              {filteredReports.length === 0 ? (
                <EmptyState message="No reports found matching your search." />
              ) : (
                filteredReports.map((report) => (
                  <div key={report.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-slate-800/30 rounded-lg border border-slate-800 hover:border-slate-700 transition-colors group animate-in slide-in-from-bottom-2">
                    <div className="flex items-center space-x-4 mb-4 sm:mb-0">
                      <div className={`p-3 rounded transition-colors ${report.status === 'Processing' ? 'bg-yellow-900/20 animate-pulse' : 'bg-slate-800 group-hover:bg-slate-700'}`}>
                        {report.format === 'CSV' ? <FileSpreadsheet className="w-6 h-6 text-green-500" /> : 
                         report.format === 'JSON' ? <FileJson className="w-6 h-6 text-orange-500" /> :
                         <FileText className="w-6 h-6 text-blue-400" />}
                      </div>
                      <div>
                        <h4 className="font-medium text-white">{report.name}</h4>
                        <div className="flex flex-wrap items-center text-xs text-slate-500 mt-1 gap-2 sm:gap-3">
                          <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {report.date}</span>
                          <span className="hidden sm:inline">•</span>
                          <span>{report.size}</span>
                          <span className="hidden sm:inline">•</span>
                          <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium border ${
                            report.status === 'Ready' ? 'bg-green-900/20 text-green-500 border-green-900/30' : 
                            report.status === 'Processing' ? 'bg-yellow-900/20 text-yellow-500 border-yellow-900/30' : 
                            'bg-red-900/20 text-red-500 border-red-900/30'
                          }`}>
                            {report.status.toUpperCase()}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
                      {report.status === 'Ready' && (
                        <button 
                          onClick={() => handleDownload(report.id)}
                          className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-800 text-slate-300 rounded hover:bg-slate-700 hover:text-white transition-colors text-sm border border-slate-700"
                        >
                          <Download className="w-4 h-4" />
                          <span className="hidden sm:inline">Download</span>
                        </button>
                      )}
                      <button 
                        onClick={() => setIsDeleteModalOpen(report.id)}
                        className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-900/20 rounded transition-colors"
                        title="Delete Report"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredSchedules.map((schedule) => (
                <div key={schedule.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-slate-800/30 rounded-lg border border-slate-800 hover:border-slate-700 transition-colors animate-in slide-in-from-bottom-2">
                  <div className="flex items-center space-x-4 mb-4 sm:mb-0">
                    <div className="p-3 bg-slate-800 rounded">
                      <Clock className={`w-6 h-6 ${schedule.active ? 'text-blue-500' : 'text-slate-500'}`} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium text-white">{schedule.name}</h4>
                        {!schedule.active && <span className="text-[10px] bg-slate-700 text-slate-400 px-1.5 py-0.5 rounded">PAUSED</span>}
                      </div>
                      <div className="flex flex-wrap items-center text-xs text-slate-500 mt-1 gap-3">
                        <span className="flex items-center gap-1"><RefreshCw className="w-3 h-3" /> {schedule.frequency}</span>
                        <span>•</span>
                        <span>Next: {schedule.nextRun}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 w-full sm:w-auto justify-between sm:justify-end">
                    <div className="text-right mr-4 hidden md:block">
                      <div className="text-xs text-slate-500">Recipients</div>
                      <div className="text-sm text-slate-300 flex items-center gap-1 justify-end">
                        <Mail className="w-3 h-3" /> {schedule.recipients.split(',')[0]} {schedule.recipients.includes(',') && `+${schedule.recipients.split(',').length - 1}`}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                          type="checkbox" 
                          className="sr-only peer" 
                          checked={schedule.active} 
                          onChange={() => handleToggleSchedule(schedule.id)} 
                        />
                        <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                      <button 
                        onClick={() => handleDeleteSchedule(schedule.id)}
                        className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-900/20 rounded transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              
              <button 
                onClick={() => setIsScheduleModalOpen(true)}
                className="w-full py-3 border-2 border-dashed border-slate-800 rounded-lg text-slate-500 hover:text-blue-400 hover:border-blue-500/50 hover:bg-slate-800/30 transition-all flex items-center justify-center space-x-2 group"
              >
                <Plus className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>Create New Schedule</span>
              </button>
            </div>
          )}
        </div>
      </div>
      </ScrollReveal>

      {/* Generate Report Modal */}
      {isGenerateModalOpen && (
        <Modal title="Generate New Report" onClose={() => setIsGenerateModalOpen(false)}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Report Name</label>
              <input 
                type="text" 
                value={newReportData.name}
                onChange={(e) => setNewReportData({...newReportData, name: e.target.value})}
                placeholder="e.g., Weekly Incident Summary"
                className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-white focus:border-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Report Type</label>
              <select 
                value={newReportData.type}
                onChange={(e) => setNewReportData({...newReportData, type: e.target.value})}
                className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-white focus:border-blue-500 outline-none"
              >
                <option>Monthly Summary</option>
                <option>Incident Detail</option>
                <option>Weekly Brief</option>
                <option>Audit Log</option>
                <option>Threat Analysis</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Format</label>
              <div className="flex gap-4">
                {['PDF', 'CSV', 'JSON'].map((fmt) => (
                  <label key={fmt} className="flex items-center space-x-2 cursor-pointer">
                    <input 
                      type="radio" 
                      name="format" 
                      value={fmt}
                      checked={newReportData.format === fmt}
                      onChange={(e) => setNewReportData({...newReportData, format: e.target.value})}
                      className="text-blue-600 focus:ring-blue-500 bg-slate-800 border-slate-700"
                    />
                    <span className="text-slate-300 text-sm">{fmt}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button onClick={() => setIsGenerateModalOpen(false)} className="px-4 py-2 text-slate-400 hover:text-white">Cancel</button>
              <button onClick={handleGenerateReport} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-500">Generate Report</button>
            </div>
          </div>
        </Modal>
      )}

      {/* Schedule Modal */}
      {isScheduleModalOpen && (
        <Modal title="Create Schedule" onClose={() => setIsScheduleModalOpen(false)}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Schedule Name</label>
              <input 
                type="text" 
                value={newScheduleData.name}
                onChange={(e) => setNewScheduleData({...newScheduleData, name: e.target.value})}
                className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-white focus:border-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Frequency</label>
              <select 
                value={newScheduleData.frequency}
                onChange={(e) => setNewScheduleData({...newScheduleData, frequency: e.target.value})}
                className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-white focus:border-blue-500 outline-none"
              >
                <option>Daily</option>
                <option>Weekly</option>
                <option>Monthly</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Recipients (Email)</label>
              <input 
                type="email" 
                value={newScheduleData.recipients}
                onChange={(e) => setNewScheduleData({...newScheduleData, recipients: e.target.value})}
                placeholder="team@example.com"
                className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-white focus:border-blue-500 outline-none"
              />
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button onClick={() => setIsScheduleModalOpen(false)} className="px-4 py-2 text-slate-400 hover:text-white">Cancel</button>
              <button onClick={handleAddSchedule} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-500">Create Schedule</button>
            </div>
          </div>
        </Modal>
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && (
        <Modal title="Confirm Deletion" onClose={() => setIsDeleteModalOpen(null)}>
          <div className="text-center">
            <div className="bg-red-900/20 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <AlertCircle className="w-8 h-8 text-red-500" />
            </div>
            <h3 className="text-lg font-medium text-white mb-2">Delete Report?</h3>
            <p className="text-slate-400 mb-6">Are you sure you want to permanently delete this report? This action cannot be undone.</p>
            <div className="flex justify-center gap-3">
              <button onClick={() => setIsDeleteModalOpen(null)} className="px-4 py-2 bg-slate-800 text-slate-300 rounded hover:bg-slate-700">Cancel</button>
              <button onClick={() => handleDeleteReport(isDeleteModalOpen)} className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-500">Delete Permanently</button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

// Reusable Components
function StatsCard({ icon, color, value, label }: { icon: React.ReactNode, color: string, value: string | number, label: string }) {
  const colorClasses = {
    blue: 'bg-blue-900/20 text-blue-500',
    purple: 'bg-purple-900/20 text-purple-500',
    green: 'bg-green-900/20 text-green-500'
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-lg p-6 flex items-center space-x-4 hover:border-slate-700 transition-all hover:-translate-y-1 shadow-lg">
      <div className={`p-3 rounded-full ${colorClasses[color as keyof typeof colorClasses]}`}>
        {icon}
      </div>
      <div>
        <div className="text-2xl font-bold text-white">{value}</div>
        <div className="text-sm text-slate-400">{label}</div>
      </div>
    </div>
  );
}

function TabButton({ active, onClick, label, count }: { active: boolean, onClick: () => void, label: string, count: number }) {
  return (
    <button
      onClick={onClick}
      className={`relative px-6 py-4 text-sm font-medium transition-all border-b-2 flex items-center gap-2 ${
        active
          ? 'border-blue-500 text-white'
          : 'border-transparent text-slate-400 hover:text-white hover:bg-slate-800/50'
      }`}
    >
      {label}
      <span className={`px-2 py-0.5 rounded-full text-[10px] ${active ? 'bg-blue-600/20 text-blue-400' : 'bg-slate-800 text-slate-500'}`}>
        {count}
      </span>
    </button>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="text-center py-12 bg-slate-800/20 rounded-lg border border-slate-800 border-dashed">
      <div className="bg-slate-800/50 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
        <Search className="w-8 h-8 text-slate-500" />
      </div>
      <p className="text-slate-400">{message}</p>
    </div>
  );
}

function Modal({ title, onClose, children }: { title: string, onClose: () => void, children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 rounded-xl w-full max-w-md p-6 shadow-2xl scale-100 animate-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-white">{title}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1 hover:bg-slate-800 rounded transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
