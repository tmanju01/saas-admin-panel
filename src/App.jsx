'use client';

import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import MetricsGrid from './components/MetricsGrid';
import AnalyticsGrid from './components/AnalyticsGrid';
import DataTable from './components/DataTable';
import RecentCustomers from './components/RecentCustomers';
import LiveLogsStream from './components/LiveLogsStream';
import SettingsPanel from './components/SettingsPanel';
import Toast from './components/Toast';
import { mockCustomers, mockActivityLogs } from './data/mockData';
import { ArrowRight, Zap } from 'lucide-react';

export default function App() {
  const [darkMode, setDarkMode] = useState(true); // Premium dark mode by default
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');
  const [toast, setToast] = useState(null);

 
  const [liveLogs, setLiveLogs] = useState(mockActivityLogs);
  const [isLogStreaming, setIsLogStreaming] = useState(true);
  const [logFilter, setLogFilter] = useState('all');


  const [settings, setSettings] = useState({
    siteName: 'MarinaPy Control',
    backupFrequency: 'hourly',
    maxComputeNodes: 32,
    smtpServer: 'smtp.marinapy.io',
    mfaRequired: true,
    maintenanceMode: false
  });

  
  const triggerToast = (toastObj) => {
    setToast(toastObj);
  };

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3500);
      return () => clearTimeout(timer);
    }
  }, [toast]);


  useEffect(() => {
    if (!isLogStreaming) return;

    const logTemplates = [
      { type: 'info', message: 'Ingress node telemetry compiled successfully.', code: 'INGRESS_OK' },
      { type: 'success', message: 'JWT token validated for security context principal.', code: 'AUTH_JWT' },
      { type: 'warning', message: 'Database replication synchronization delayed by 180ms.', code: 'REPL_LAG' },
      { type: 'error', message: 'Webhook endpoint delivery timed out (retrying in 10s).', code: 'WEBHOOK_ERR' },
      { type: 'info', message: 'Flush operation completed. Removed 2,341 stale objects.', code: 'CACHE_FLUSH' },
      { type: 'success', message: 'Administrative credentials verified on node cluster.', code: 'ADMIN_SIGN' }
    ];

    const interval = setInterval(() => {
      const randomTemplate = logTemplates[Math.floor(Math.random() * logTemplates.length)];
      const newLog = {
        id: Date.now(),
        type: randomTemplate.type,
        message: randomTemplate.message,
        time: 'Just now',
        code: randomTemplate.code
      };
      setLiveLogs(prev => [newLog, ...prev.slice(0, 49)]); // Maintain buffer size 50
    }, 5000);

    return () => clearInterval(interval);
  }, [isLogStreaming]);

  const handleClearLogs = () => {
    setLiveLogs([]);
    triggerToast({ type: 'info', title: 'Logs Cleared', text: 'Telemetry buffer has been successfully flushed.' });
  };

  const getLogColor = (type) => {
    switch (type) {
      case 'success': return 'text-emerald-500 border-emerald-500/10 bg-emerald-500/5';
      case 'warning': return 'text-amber-500 border-amber-500/10 bg-amber-500/5';
      case 'error': return 'text-rose-500 border-rose-500/10 bg-rose-500/5';
      default: return 'text-sky-500 border-sky-500/10 bg-sky-500/5';
    }
  };

  return (
    <div className={`h-screen flex overflow-hidden ${darkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'}`}>
      
      {/* Sidebar collapsible panel */}
      <Sidebar 
        isCollapsed={isCollapsed} 
        setIsCollapsed={setIsCollapsed} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* Main viewport panels */}
      <div className={`flex flex-col flex-1 h-full overflow-hidden transition-all duration-300
        ${isCollapsed ? 'lg:pl-20' : 'lg:pl-64'}
      `}>
        
        {/* Navigation header */}
        <Header 
          darkMode={darkMode} 
          setDarkMode={setDarkMode} 
          setMobileOpen={setMobileOpen}
          globalSearchQuery={globalSearchQuery}
          setGlobalSearchQuery={setGlobalSearchQuery}
          setActiveTab={setActiveTab}
        />

        {/* Dynamic subview contents */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 no-scrollbar">
          <div className="max-w-7xl mx-auto space-y-6">
            
            {/* VIEW 1: MAIN TELEMETRY DASHBOARD */}
            {activeTab === 'dashboard' && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                      Administrative Control Terminal
                    </h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
                      Core metrics, real-time node visualizations, and client infrastructure registers.
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                      Core nodes operational
                    </span>
                    <button 
                      onClick={() => setActiveTab('customers')}
                      className="flex items-center gap-1 text-xs font-extrabold text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                      <span>Open Customer Registry</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <MetricsGrid />
                <AnalyticsGrid />

                {/* Recent Registrations Summary (Simple Dashboard View) */}
                <RecentCustomers 
                  customers={mockCustomers} 
                  onNavigateToRegistry={() => setActiveTab('customers')} 
                />
              </div>
            )}

            {/* VIEW 2: CLIENT REGISTRY */}
            {activeTab === 'customers' && (
              <div className="space-y-4 animate-fade-in">
                <div>
                  <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Customer Registry Index</h1>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
                    Comprehensive dataset tracking infrastructure licenses, CPU rates, and database environments.
                  </p>
                </div>
                <DataTable 
                  customers={mockCustomers} 
                  globalSearchQuery={globalSearchQuery}
                  setGlobalSearchQuery={setGlobalSearchQuery}
                  onToastMessage={triggerToast}
                />
              </div>
            )}

            {/* VIEW 3: SYSTEM CHARTS */}
            {activeTab === 'analytics' && (
              <div className="space-y-6 animate-fade-in">
                <div>
                  <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Visual Telemetry Analytics</h1>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
                    Interactive visualizations measuring data throughput, active user loads, and node pings.
                  </p>
                </div>
                <MetricsGrid />
                <AnalyticsGrid />
              </div>
            )}

            {/* VIEW 4: LIVE TELEMETRY TERMINAL (EXTRACTED) */}
            {activeTab === 'logs' && (
              <LiveLogsStream
                liveLogs={liveLogs}
                isLogStreaming={isLogStreaming}
                setIsLogStreaming={setIsLogStreaming}
                logFilter={logFilter}
                setLogFilter={setLogFilter}
                onClearLogs={handleClearLogs}
                getLogColor={getLogColor}
              />
            )}

            {/* VIEW 5: CONFIG SETTINGS PANEL (EXTRACTED) */}
            {activeTab === 'settings' && (
              <SettingsPanel
                settings={settings}
                setSettings={setSettings}
                onToastMessage={triggerToast}
              />
            )}

          </div>
        </main>

      </div>

      {/* Floating System Toast Alerts (EXTRACTED) */}
      <Toast toast={toast} onClose={() => setToast(null)} />

    </div>
  );
}
