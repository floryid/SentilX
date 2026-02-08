"use client";

import { useState, useEffect } from 'react';
import { 
  User, Bell, Shield, Key, Sliders, Globe, Lock, Save, 
  CheckCircle, AlertCircle, Plus, Trash2, Eye, EyeOff,
  Link as LinkIcon, Slack, Github, Server, Check, Copy, Upload
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { Language } from '@/lib/translations';
import ScrollReveal from '@/components/ScrollReveal';

// Types
interface ApiKey {
  id: string;
  key: string;
  name: string;
  created: string;
  lastUsed: string;
}

interface Integration {
  id: string;
  name: string;
  icon: any;
  status: 'Connected' | 'Disconnected';
  description: string;
  isLoading?: boolean;
}

export default function SettingsPage() {
  const { language, setLanguage, t } = useLanguage();
  const [activeTab, setActiveTab] = useState('general');
  const [isSaving, setIsSaving] = useState(false);
  const [showToast, setShowToast] = useState<{message: string, type: 'success' | 'error'} | null>(null);

  // --- State: General ---
  const [generalSettings, setGeneralSettings] = useState({
    workspaceName: 'SentinelX Production',
    timezone: 'UTC (GMT+00:00)',
    theme: 'Dark'
  });

  // --- State: Account ---
  const [accountSettings, setAccountSettings] = useState({
    fullName: 'John Doe',
    email: 'admin@sentinel-x.com',
    role: 'Administrator'
  });

  // --- State: Notifications ---
  const [notifications, setNotifications] = useState({
    securityAlerts: true,
    systemHealth: true,
    newDevice: true,
    weeklySummaries: false,
    emailDigest: true
  });

  // --- State: Security ---
  const [securitySettings, setSecuritySettings] = useState({
    twoFactorEnabled: false,
    sessionTimeout: '30 minutes',
    passwordLastChanged: '30 days ago'
  });
  const [passwordForm, setPasswordForm] = useState({ current: '', new: '', confirm: '' });

  // --- State: API Keys ---
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([
    { id: '1', key: 'sk_live_51Mx...8x92', name: 'Production Server', created: 'Oct 01, 2024', lastUsed: '2 mins ago' }
  ]);

  // --- State: Integrations ---
  const [integrations, setIntegrations] = useState<Integration[]>([
    { id: 'slack', name: 'Slack', icon: Slack, status: 'Connected', description: 'Receive alerts in #security-ops' },
    { id: 'github', name: 'GitHub', icon: Github, status: 'Disconnected', description: 'Sync issues from vulnerability reports' },
    { id: 'jira', name: 'Jira', icon: Server, status: 'Disconnected', description: 'Create tickets for critical incidents' },
    { id: 'aws', name: 'AWS CloudWatch', icon: Globe, status: 'Connected', description: 'Monitor infrastructure logs and metrics' },
    { id: 'pagerduty', name: 'PagerDuty', icon: Bell, status: 'Disconnected', description: 'Trigger incidents for on-call teams' },
  ]);

  // --- Handlers ---

  const handleTestConnection = (id: string) => {
    setShowToast({ message: t.settings.toasts.testingConnection, type: 'success' }); // Re-using success type for info
    setTimeout(() => {
      setShowToast({ message: t.settings.toasts.connectionVerified, type: 'success' });
      setTimeout(() => setShowToast(null), 3000);
    }, 1500);
  };

  const handleCopyKey = (key: string) => {
    navigator.clipboard.writeText(key);
    setShowToast({ message: t.settings.toasts.apiKeyCopied, type: 'success' });
    setTimeout(() => setShowToast(null), 3000);
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      // Simulate upload
      setShowToast({ message: t.settings.toasts.avatarUpdated, type: 'success' });
      setTimeout(() => setShowToast(null), 3000);
    }
  };

  const handleSave = () => {
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      setShowToast({ message: t.settings.toasts.settingsSaved, type: 'success' });
      setTimeout(() => setShowToast(null), 3000);
    }, 1500);
  };

  const handleGenerateKey = () => {
    const newKey: ApiKey = {
      id: Date.now().toString(),
      key: `sk_live_${Math.random().toString(36).substring(2, 15)}...${Math.random().toString(36).substring(2, 6)}`,
      name: `New Key ${apiKeys.length + 1}`,
      created: t.settings.api.justNow,
      lastUsed: t.settings.api.never
    };
    setApiKeys([...apiKeys, newKey]);
    setShowToast({ message: t.settings.toasts.apiKeyGenerated, type: 'success' });
    setTimeout(() => setShowToast(null), 3000);
  };

  const handleRevokeKey = (id: string) => {
    setApiKeys(apiKeys.filter(k => k.id !== id));
    setShowToast({ message: t.settings.toasts.apiKeyRevoked, type: 'success' });
    setTimeout(() => setShowToast(null), 3000);
  };

  const handleToggleIntegration = (id: string) => {
    // Set loading state
    setIntegrations(integrations.map(int => 
      int.id === id ? { ...int, isLoading: true } : int
    ));

    // Simulate connection delay
    setTimeout(() => {
      setIntegrations(currentIntegrations => currentIntegrations.map(int => {
        if (int.id === id) {
          const newStatus = int.status === 'Connected' ? 'Disconnected' : 'Connected';
          const statusText = newStatus === 'Connected' ? t.settings.toasts.connected : t.settings.toasts.disconnected;
          setShowToast({ 
            message: `${int.name} ${statusText}`, 
            type: 'success' 
          });
          setTimeout(() => setShowToast(null), 3000);
          return { ...int, status: newStatus, isLoading: false };
        }
        return int;
      }));
    }, 1500);
  };

  const handleToggle2FA = () => {
    setSecuritySettings(prev => ({ ...prev, twoFactorEnabled: !prev.twoFactorEnabled }));
    setShowToast({ 
      message: !securitySettings.twoFactorEnabled ? t.settings.toasts.twoFactorEnabled : t.settings.toasts.twoFactorDisabled, 
      type: 'success' 
    });
    setTimeout(() => setShowToast(null), 3000);
  };

  const tabs = [
    { id: 'general', label: t.settings.tabs.general, icon: Sliders },
    { id: 'account', label: t.settings.tabs.account, icon: User },
    { id: 'notifications', label: t.settings.tabs.notifications, icon: Bell },
    { id: 'security', label: t.settings.tabs.security, icon: Shield },
    { id: 'integrations', label: t.settings.tabs.integrations, icon: LinkIcon }, // New Tab
    { id: 'api', label: t.settings.tabs.api, icon: Key },
  ];

  return (
    <div className="space-y-6 relative">
      {/* Toast Notification */}
      {showToast && (
        <div className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-xl flex items-center space-x-3 animate-in slide-in-from-top-2 fade-in duration-300 ${
          showToast.type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
        }`}>
          {showToast.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
          <span className="font-medium">{showToast.message}</span>
        </div>
      )}

      {/* Header */}
      <ScrollReveal direction="down">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white">{t.settings.title}</h2>
            <p className="text-slate-400">{t.settings.subtitle}</p>
          </div>
          <button 
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center space-x-2 px-6 py-2.5 bg-blue-600 text-white rounded-md hover:bg-blue-500 transition-all shadow-lg shadow-blue-900/20 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSaving ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>{t.settings.saving}</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>{t.settings.save}</span>
              </>
            )}
          </button>
        </div>
      </ScrollReveal>

      <ScrollReveal direction="up" delay={0.2}>
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Settings Navigation */}
          <div className="w-full lg:w-64">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-col gap-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center justify-center lg:justify-start space-x-3 px-4 py-3 rounded-lg transition-all ${
                      activeTab === tab.id
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    <span className="font-medium truncate">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Settings Content */}
          <div className="flex-1 bg-slate-900 border border-slate-800 rounded-lg p-6 min-h-[500px] shadow-xl">
            
            {/* General Settings */}
            {activeTab === 'general' && (
              <div className="space-y-6 animate-in fade-in duration-300">
                <h3 className="text-lg font-medium text-white border-b border-slate-800 pb-4">{t.settings.general.title}</h3>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-1">{t.settings.general.workspaceName}</label>
                      <input 
                        type="text" 
                        value={generalSettings.workspaceName}
                        onChange={(e) => setGeneralSettings({...generalSettings, workspaceName: e.target.value})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-1">{t.settings.general.timezone}</label>
                      <select 
                        value={generalSettings.timezone}
                        onChange={(e) => setGeneralSettings({...generalSettings, timezone: e.target.value})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors"
                      >
                        <option>UTC (GMT+00:00)</option>
                        <option>EST (GMT-05:00)</option>
                        <option>PST (GMT-08:00)</option>
                        <option>WIB (GMT+07:00)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                     <label className="block text-sm font-medium text-slate-400 mb-3">{t.settings.general.language}</label>
                     <div className="flex items-center space-x-6">
                        {[
                          { code: 'en', label: 'English' },
                          { code: 'es', label: 'Español' },
                          { code: 'id', label: 'Indonesia' }
                        ].map((lang) => (
                          <label key={lang.code} className="flex items-center space-x-2 cursor-pointer group">
                             <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                               language === lang.code ? 'border-blue-500 bg-blue-500/20' : 'border-slate-600 bg-slate-800'
                             }`}>
                               {language === lang.code && <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />}
                             </div>
                             <input 
                                type="radio" 
                                name="lang" 
                                className="hidden" 
                                checked={language === lang.code}
                                onChange={() => setLanguage(lang.code as Language)}
                             />
                             <span className={`transition-colors ${language === lang.code ? 'text-white' : 'text-slate-400 group-hover:text-slate-300'}`}>{lang.label}</span>
                          </label>
                        ))}
                     </div>
                  </div>
                </div>
              </div>
            )}

            {/* Account Settings */}
            {activeTab === 'account' && (
              <div className="space-y-6 animate-in fade-in duration-300">
                <h3 className="text-lg font-medium text-white border-b border-slate-800 pb-4">{t.settings.account.title}</h3>
                <div className="flex items-center space-x-6 mb-6">
                   <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg overflow-hidden relative group cursor-pointer">
                      {accountSettings.fullName.split(' ').map(n => n[0]).join('')}
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Upload className="w-6 h-6 text-white" />
                      </div>
                      <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleAvatarChange} accept="image/*" />
                   </div>
                   <div>
                      <label className="px-4 py-2 bg-slate-800 text-white text-sm rounded-md border border-slate-700 hover:bg-slate-700 transition-colors shadow-sm cursor-pointer inline-flex items-center gap-2">
                        <Upload className="w-4 h-4" />
                        <span>{t.settings.account.changeAvatar}</span>
                        <input type="file" className="hidden" onChange={handleAvatarChange} accept="image/*" />
                      </label>
                      <p className="text-xs text-slate-500 mt-2">{t.settings.account.avatarHelp}</p>
                   </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div>
                      <label className="block text-sm font-medium text-slate-400 mb-1">{t.settings.account.fullName}</label>
                      <input 
                        type="text" 
                        value={accountSettings.fullName}
                        onChange={(e) => setAccountSettings({...accountSettings, fullName: e.target.value})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors" 
                      />
                   </div>
                   <div>
                      <label className="block text-sm font-medium text-slate-400 mb-1">{t.settings.account.email}</label>
                      <input 
                        type="email" 
                        value={accountSettings.email}
                        onChange={(e) => setAccountSettings({...accountSettings, email: e.target.value})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors" 
                      />
                   </div>
                   <div>
                      <label className="block text-sm font-medium text-slate-400 mb-1">{t.settings.account.role}</label>
                      <input 
                        type="text" 
                        value={accountSettings.role}
                        disabled
                        className="w-full bg-slate-800/50 border border-slate-700 rounded-md px-3 py-2 text-slate-500 cursor-not-allowed" 
                      />
                   </div>
                </div>
              </div>
            )}

            {/* Notification Settings */}
            {activeTab === 'notifications' && (
              <div className="space-y-6 animate-in fade-in duration-300">
                <h3 className="text-lg font-medium text-white border-b border-slate-800 pb-4">{t.settings.notifications.title}</h3>
                
                <div className="space-y-3">
                   {[
                     { key: 'securityAlerts', label: t.settings.notifications.securityAlerts, desc: t.settings.notifications.descriptions.securityAlerts },
                     { key: 'systemHealth', label: t.settings.notifications.systemHealth, desc: t.settings.notifications.descriptions.systemHealth },
                     { key: 'newDevice', label: t.settings.notifications.newDevice, desc: t.settings.notifications.descriptions.newDevice },
                     { key: 'weeklySummaries', label: t.settings.notifications.weeklySummaries, desc: t.settings.notifications.descriptions.weeklySummaries },
                     { key: 'emailDigest', label: t.settings.notifications.emailDigest, desc: t.settings.notifications.descriptions.emailDigest }
                   ].map((item) => (
                      <div key={item.key} className="flex items-center justify-between p-4 bg-slate-800/30 rounded-lg border border-slate-800 hover:border-slate-700 transition-colors">
                         <div>
                           <div className="text-slate-200 font-medium">{item.label}</div>
                           <div className="text-slate-500 text-xs mt-0.5">{item.desc}</div>
                         </div>
                         <label className="relative inline-flex items-center cursor-pointer">
                           <input 
                             type="checkbox" 
                             className="sr-only peer" 
                             checked={notifications[item.key as keyof typeof notifications]} 
                             onChange={() => setNotifications({
                               ...notifications, 
                               [item.key]: !notifications[item.key as keyof typeof notifications]
                             })}
                           />
                           <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                         </label>
                      </div>
                   ))}
                </div>
              </div>
            )}

            {/* Security Settings */}
            {activeTab === 'security' && (
               <div className="space-y-6 animate-in fade-in duration-300">
                 <h3 className="text-lg font-medium text-white border-b border-slate-800 pb-4">{t.settings.security.title}</h3>
                 
                 <div className="space-y-6">
                    {/* 2FA Section */}
                    <div className={`p-5 rounded-lg border transition-colors ${
                      securitySettings.twoFactorEnabled 
                        ? 'bg-green-900/10 border-green-900/30' 
                        : 'bg-yellow-900/10 border-yellow-900/30'
                    }`}>
                       <div className="flex justify-between items-start">
                         <div>
                           <h4 className={`font-bold mb-1 flex items-center gap-2 ${
                             securitySettings.twoFactorEnabled ? 'text-green-500' : 'text-yellow-500'
                           }`}>
                              <Lock className="w-4 h-4" />
                              {t.settings.security.twoFactor}
                           </h4>
                           <p className={`text-sm mb-3 ${
                             securitySettings.twoFactorEnabled ? 'text-green-200/70' : 'text-yellow-200/70'
                           }`}>
                             {securitySettings.twoFactorEnabled 
                               ? 'Your account is secured with 2FA.' 
                               : 'Add an extra layer of security to your account.'}
                           </p>
                         </div>
                         <div className="flex items-center gap-2">
                           {securitySettings.twoFactorEnabled && <CheckCircle className="w-6 h-6 text-green-500" />}
                         </div>
                       </div>
                       <button 
                         onClick={handleToggle2FA}
                       className={`px-4 py-2 text-sm rounded font-medium transition-colors ${
                         securitySettings.twoFactorEnabled 
                           ? 'bg-slate-800 text-slate-300 hover:bg-slate-700' 
                           : 'bg-yellow-600 text-white hover:bg-yellow-500'
                       }`}
                     >
                       {securitySettings.twoFactorEnabled ? t.settings.security.disable2FA : t.settings.security.enable2FA}
                     </button>
                  </div>

                  {/* Password Change */}
                  <div className="space-y-4 pt-4 border-t border-slate-800">
                     <h4 className="text-white font-medium">{t.settings.security.changePassword}</h4>
                     <div>
                        <label className="block text-sm font-medium text-slate-400 mb-1">{t.settings.security.currentPassword}</label>
                        <input type="password" placeholder="••••••••" className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-white focus:outline-none focus:border-blue-500" />
                     </div>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                           <label className="block text-sm font-medium text-slate-400 mb-1">{t.settings.security.newPassword}</label>
                           <input type="password" placeholder="••••••••" className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-white focus:outline-none focus:border-blue-500" />
                        </div>
                        <div>
                           <label className="block text-sm font-medium text-slate-400 mb-1">{t.settings.security.confirmPassword}</label>
                           <input type="password" placeholder="••••••••" className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-white focus:outline-none focus:border-blue-500" />
                        </div>
                     </div>
                  </div>
               </div>
             </div>
          )}

          {/* Integrations Settings (New) */}
          {activeTab === 'integrations' && (
             <div className="space-y-6 animate-in fade-in duration-300">
               <h3 className="text-lg font-medium text-white border-b border-slate-800 pb-4">{t.settings.integrations.title}</h3>
               
               <div className="grid gap-4">
                 {integrations.map((integration) => {
                   const Icon = integration.icon;
                   return (
                     <div key={integration.id} className="flex items-center justify-between p-4 bg-slate-800/30 rounded-lg border border-slate-800 hover:border-slate-700 transition-colors">
                       <div className="flex items-center space-x-4">
                         <div className="p-3 bg-slate-800 rounded-lg border border-slate-700">
                           <Icon className="w-6 h-6 text-white" />
                         </div>
                         <div>
                           <h4 className="font-bold text-white">{integration.name}</h4>
                           <p className="text-sm text-slate-400">{t.settings.integrations.descriptions[integration.id as keyof typeof t.settings.integrations.descriptions]}</p>
                         </div>
                       </div>
                       <div className="flex items-center gap-4">
                         <div className={`flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded ${
                           integration.status === 'Connected' 
                             ? 'bg-green-900/20 text-green-500 border border-green-900/30' 
                             : 'bg-slate-700/50 text-slate-400 border border-slate-700'
                         }`}>
                           <div className={`w-1.5 h-1.5 rounded-full ${integration.status === 'Connected' ? 'bg-green-500' : 'bg-slate-500'}`} />
                           {integration.status === 'Connected' ? t.settings.integrations.connected : t.settings.integrations.disconnected}
                        </div>
                        {integration.status === 'Connected' && (
                          <button
                            onClick={() => handleTestConnection(integration.id)}
                            className="px-3 py-1.5 text-sm rounded font-medium border border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
                          >
                            {t.settings.integrations.test}
                          </button>
                        )}
                        <button 
                          onClick={() => handleToggleIntegration(integration.id)}
                           disabled={integration.isLoading}
                           className={`px-3 py-1.5 text-sm rounded font-medium border transition-colors flex items-center gap-2 ${
                             integration.status === 'Connected'
                               ? 'border-red-500/30 text-red-400 hover:bg-red-900/20'
                               : 'bg-blue-600 border-transparent text-white hover:bg-blue-500'
                           } ${integration.isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
                         >
                           {integration.isLoading && <div className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />}
                           {integration.status === 'Connected' ? t.settings.integrations.disconnect : t.settings.integrations.connect}
                         </button>
                       </div>
                     </div>
                   );
                 })}
               </div>
               
               <div className="mt-6 p-4 bg-blue-900/10 border border-blue-900/30 rounded-lg flex items-center justify-between">
                 <div>
                   <h4 className="text-blue-400 font-bold text-sm">{t.settings.integrations.needMore}</h4>
                   <p className="text-xs text-blue-200/60 mt-1">{t.settings.integrations.marketplaceDesc}</p>
                 </div>
                 <button className="text-xs bg-slate-800 hover:bg-slate-700 text-white px-3 py-2 rounded transition-colors">
                   {t.settings.integrations.browseMarketplace}
                 </button>
               </div>
             </div>
          )}

          {/* API Settings */}
          {activeTab === 'api' && (
             <div className="space-y-6 animate-in fade-in duration-300">
               <h3 className="text-lg font-medium text-white border-b border-slate-800 pb-4">{t.settings.api.title}</h3>
               
               <div className="space-y-4">
                  {apiKeys.map((key) => (
                    <div key={key.id} className="bg-slate-800/50 p-4 rounded-lg border border-slate-700 group">
                       <div className="flex justify-between items-start mb-2">
                          <div>
                             <div className="flex items-center gap-2 mb-1">
                                <span className="text-white font-medium">{key.name}</span>
                                <span className="text-[10px] bg-green-900/30 text-green-400 px-1.5 py-0.5 rounded border border-green-900/50">{t.settings.api.active}</span>
                             </div>
                             <div className="flex items-center gap-2">
                               <div className="font-mono text-sm text-blue-400 bg-slate-900/50 px-2 py-1 rounded border border-slate-800 inline-block">
                                 {key.key}
                               </div>
                               <button 
                                 onClick={() => handleCopyKey(key.key)}
                                 className="p-1 text-slate-500 hover:text-white transition-colors"
                                 title={t.settings.api.copy}
                               >
                                 <Copy className="w-3.5 h-3.5" />
                               </button>
                             </div>
                             <div className="text-xs text-slate-500 mt-2 flex gap-3">
                               <span>{t.settings.api.created}: {key.created}</span>
                               <span>•</span>
                               <span>{t.settings.api.lastUsed}: {key.lastUsed}</span>
                             </div>
                          </div>
                          <button 
                            onClick={() => handleRevokeKey(key.id)}
                            className="text-slate-500 hover:text-red-400 p-2 hover:bg-slate-800 rounded transition-colors" 
                            title={t.settings.api.revoke}
                          >
                             <Trash2 className="w-4 h-4" />
                          </button>
                       </div>
                    </div>
                  ))}

                  <button 
                    onClick={handleGenerateKey}
                    className="w-full py-3 border-2 border-dashed border-slate-700 rounded-lg text-slate-400 hover:text-white hover:border-slate-500 hover:bg-slate-800/50 transition-all flex items-center justify-center gap-2 group"
                  >
                     <Plus className="w-5 h-5 group-hover:scale-110 transition-transform" />
                     <span>{t.settings.api.generate}</span>
                  </button>
               </div>
            </div>
          )}
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
