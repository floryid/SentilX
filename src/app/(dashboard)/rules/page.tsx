"use client";

import { useState } from 'react';
import { Shield, Plus, Search, Filter, MoreVertical, ToggleLeft, ToggleRight, Trash2, Edit, X } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';

const mockRules = [
  { id: 'R-1001', name: 'Block SQL Injection Patterns', type: 'WAF', severity: 'Critical', status: 'active', hits: '1,245', lastTriggered: '2m ago' },
  { id: 'R-1002', name: 'Detect Port Scanning', type: 'IDS', severity: 'High', status: 'active', hits: '856', lastTriggered: '15m ago' },
  { id: 'R-1003', name: 'Rate Limit API Requests', type: 'Rate Limit', severity: 'Medium', status: 'active', hits: '12,503', lastTriggered: 'Just now' },
  { id: 'R-1004', name: 'Block Suspicious User Agents', type: 'WAF', severity: 'Low', status: 'disabled', hits: '0', lastTriggered: '2d ago' },
  { id: 'R-1005', name: 'Prevent SSH Brute Force', type: 'Firewall', severity: 'High', status: 'active', hits: '342', lastTriggered: '1h ago' },
  { id: 'R-1006', name: 'Geo-block High Risk Countries', type: 'Firewall', severity: 'Medium', status: 'active', hits: '4,102', lastTriggered: '5m ago' },
];

export default function RulesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('ALL');
  const [rules, setRules] = useState(mockRules);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRule, setEditingRule] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: '',
    type: 'WAF',
    severity: 'Medium',
    status: 'active'
  });

  const filteredRules = rules.filter(rule => {
    if (filterType !== 'ALL' && rule.type !== filterType) return false;
    if (searchTerm && !rule.name.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  const toggleStatus = (id: string) => {
    setRules(rules.map(rule => 
      rule.id === id ? { ...rule, status: rule.status === 'active' ? 'disabled' : 'active' } : rule
    ));
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this rule?')) {
      setRules(rules.filter(rule => rule.id !== id));
    }
  };

  const handleEdit = (rule: any) => {
    setEditingRule(rule);
    setFormData({
      name: rule.name,
      type: rule.type,
      severity: rule.severity,
      status: rule.status
    });
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setEditingRule(null);
    setFormData({
      name: '',
      type: 'WAF',
      severity: 'Medium',
      status: 'active'
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingRule) {
      setRules(rules.map(rule => 
        rule.id === editingRule.id ? { ...rule, ...formData } : rule
      ));
    } else {
      const newRule = {
        id: `R-${Math.floor(1000 + Math.random() * 9000)}`,
        ...formData,
        hits: '0',
        lastTriggered: 'Never'
      };
      setRules([newRule, ...rules]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <ScrollReveal direction="down">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-white">Security Rules</h2>
            <p className="text-slate-400">Manage detection rules and automated responses</p>
          </div>
          <button 
            onClick={handleAddNew}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-500 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Rule</span>
          </button>
        </div>
      </ScrollReveal>

      {/* Filters and Search */}
      <ScrollReveal direction="right" delay={0.2}>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search rules..."
              className="w-full bg-slate-900 border border-slate-800 rounded-md pl-10 pr-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            {['ALL', 'WAF', 'IDS', 'Firewall', 'Rate Limit'].map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  filterType === type
                    ? 'bg-blue-600/20 text-blue-400 border border-blue-600/50'
                    : 'bg-slate-900 text-slate-400 border border-slate-800 hover:bg-slate-800'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* Rules Table */}
      <ScrollReveal direction="up" delay={0.3}>
        <div className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-800/50 border-b border-slate-800">
              <tr>
                <th className="p-4 text-xs font-medium text-slate-400 uppercase tracking-wider">Rule Name</th>
                <th className="p-4 text-xs font-medium text-slate-400 uppercase tracking-wider">Type</th>
                <th className="p-4 text-xs font-medium text-slate-400 uppercase tracking-wider">Severity</th>
                <th className="p-4 text-xs font-medium text-slate-400 uppercase tracking-wider">Status</th>
                <th className="p-4 text-xs font-medium text-slate-400 uppercase tracking-wider">Hits</th>
                <th className="p-4 text-xs font-medium text-slate-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredRules.map((rule) => (
                <tr key={rule.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-slate-800 rounded">
                        <Shield className={`w-4 h-4 ${
                          rule.severity === 'Critical' ? 'text-red-500' :
                          rule.severity === 'High' ? 'text-orange-500' :
                          rule.severity === 'Medium' ? 'text-yellow-500' :
                          'text-blue-500'
                        }`} />
                      </div>
                      <div>
                        <div className="font-medium text-white">{rule.name}</div>
                        <div className="text-xs text-slate-500 font-mono">{rule.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="px-2 py-1 rounded text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700">
                      {rule.type}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`text-sm font-medium ${
                      rule.severity === 'Critical' ? 'text-red-500' :
                      rule.severity === 'High' ? 'text-orange-500' :
                      rule.severity === 'Medium' ? 'text-yellow-500' :
                      'text-blue-500'
                    }`}>
                      {rule.severity}
                    </span>
                  </td>
                  <td className="p-4">
                    <button 
                      onClick={() => toggleStatus(rule.id)}
                      className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold border ${
                        rule.status === 'active' 
                          ? 'bg-green-900/20 text-green-500 border-green-900 hover:bg-green-900/30' 
                          : 'bg-slate-800 text-slate-500 border-slate-700 hover:bg-slate-700'
                      }`}
                    >
                      {rule.status === 'active' ? (
                        <>
                          <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                          ACTIVE
                        </>
                      ) : (
                        <>
                          <div className="w-1.5 h-1.5 rounded-full bg-slate-500" />
                          DISABLED
                        </>
                      )}
                    </button>
                  </td>
                  <td className="p-4">
                    <div className="text-sm text-white">{rule.hits}</div>
                    <div className="text-xs text-slate-500">{rule.lastTriggered}</div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => handleEdit(rule)}
                        className="p-1.5 hover:bg-slate-800 rounded text-slate-400 hover:text-white transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(rule.id)}
                        className="p-1.5 hover:bg-red-900/20 rounded text-slate-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredRules.length === 0 && (
            <div className="p-8 text-center text-slate-500">
              No rules found matching your filters.
            </div>
          )}
        </div>
      </ScrollReveal>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6 w-full max-w-md shadow-xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-white">
                {editingRule ? 'Edit Rule' : 'Create New Rule'}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Rule Name</label>
                <input
                  type="text"
                  required
                  className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Block Suspicious IP"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Type</label>
                  <select
                    className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  >
                    <option value="WAF">WAF</option>
                    <option value="IDS">IDS</option>
                    <option value="Firewall">Firewall</option>
                    <option value="Rate Limit">Rate Limit</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Severity</label>
                  <select
                    className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                    value={formData.severity}
                    onChange={(e) => setFormData({ ...formData, severity: e.target.value })}
                  >
                    <option value="Critical">Critical</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Status</label>
                <select
                  className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                >
                  <option value="active">Active</option>
                  <option value="disabled">Disabled</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium bg-blue-600 text-white rounded-md hover:bg-blue-500 transition-colors"
                >
                  {editingRule ? 'Update Rule' : 'Create Rule'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
