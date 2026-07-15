import React from 'react';
import { Settings, ShieldAlert, Database, Key } from 'lucide-react';

export default function SettingsPanel({
  settings,
  setSettings,
  onToastMessage
}) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Admin Control Center</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
          Manage SaaS platform global parameters, security protocols, and active server clusters.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left Column: Config Panel Forms */}
        <div className="md:col-span-2 space-y-6">
          
          {/* General settings card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="font-bold text-sm text-slate-800 dark:text-white flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Settings className="w-4 h-4 text-indigo-500" />
              <span>Global SaaS Parameters</span>
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Platform Brand Name</label>
                <input
                  type="text"
                  value={settings.siteName}
                  onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                  className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 dark:focus:border-indigo-400 rounded-xl focus:outline-none text-slate-800 dark:text-slate-200 font-bold"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">SMTP Mail Gateway</label>
                <input
                  type="text"
                  value={settings.smtpServer}
                  onChange={(e) => setSettings({ ...settings, smtpServer: e.target.value })}
                  className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 dark:focus:border-indigo-400 rounded-xl focus:outline-none text-slate-800 dark:text-slate-200 font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Replication Cron Period</label>
                <select
                  value={settings.backupFrequency}
                  onChange={(e) => setSettings({ ...settings, backupFrequency: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 dark:focus:border-indigo-400 rounded-xl focus:outline-none cursor-pointer text-slate-800 dark:text-slate-200"
                >
                  <option value="hourly">Hourly Backup</option>
                  <option value="daily">Daily Cron Sync</option>
                  <option value="weekly">Weekly Cold Store</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Max Infrastructure Nodes</label>
                <input
                  type="number"
                  value={settings.maxComputeNodes}
                  onChange={(e) => setSettings({ ...settings, maxComputeNodes: Number(e.target.value) })}
                  className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 dark:focus:border-indigo-400 rounded-xl focus:outline-none text-slate-800 dark:text-slate-200 font-mono"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => onToastMessage({ type: 'success', title: 'Settings Saved', text: 'Global configuration parameters updated successfully.' })}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold rounded-lg text-xs shadow-md shadow-indigo-500/10 hover:shadow-indigo-500/20 transition-all"
              >
                Save configurations
              </button>
            </div>
          </div>

          {/* Security policy configurations card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="font-bold text-sm text-slate-800 dark:text-white flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <ShieldAlert className="w-4 h-4 text-rose-500" />
              <span>Access & Security Protocols</span>
            </h3>

            <div className="space-y-3.5 text-xs">
              
              {/* MFA Toggle */}
              <div className="flex items-center justify-between p-3.5 border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 rounded-xl">
                <div className="space-y-0.5">
                  <span className="font-bold text-slate-800 dark:text-slate-200">Enforce Multi-Factor Authentication (MFA)</span>
                  <p className="text-[10px] text-slate-500 dark:text-slate-500 font-medium">All admin accounts must verify 2FA tokens upon login lifecycle.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSettings(prev => ({ ...prev, mfaRequired: !prev.mfaRequired }))}
                  className={`w-11 h-6 rounded-full transition-all duration-200 ease-in-out relative shrink-0 ${settings.mfaRequired ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-800'}`}
                >
                  <span className={`absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full transition-transform duration-200 ${settings.mfaRequired ? 'translate-x-5' : 'translate-x-0'}`} />
                </button>
              </div>

              {/* Maintenance Toggle */}
              <div className="flex items-center justify-between p-3.5 border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 rounded-xl">
                <div className="space-y-0.5">
                  <span className="font-bold text-slate-800 dark:text-slate-200">Enable Platform Maintenance Mode</span>
                  <p className="text-[10px] text-slate-500 dark:text-slate-500 font-medium">Redirect client requests to offline standby nodes. Ingress returns 503.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSettings(prev => ({ ...prev, maintenanceMode: !prev.maintenanceMode }))}
                  className={`w-11 h-6 rounded-full transition-all duration-200 ease-in-out relative shrink-0 ${settings.maintenanceMode ? 'bg-rose-500' : 'bg-slate-200 dark:bg-slate-800'}`}
                >
                  <span className={`absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full transition-transform duration-200 ${settings.maintenanceMode ? 'translate-x-5' : 'translate-x-0'}`} />
                </button>
              </div>

            </div>
          </div>

        </div>

        {/* Right Column: Server monitoring details */}
        <div className="space-y-6">
          
          {/* Cluster datastores status */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="font-bold text-sm text-slate-800 dark:text-white flex items-center gap-2">
              <Database className="w-4 h-4 text-emerald-500" />
              <span>Storage & Cluster telemetry</span>
            </h3>
            
            <div className="space-y-3.5 text-xs">
              <div className="space-y-1">
                <div className="flex justify-between font-bold text-slate-450 dark:text-slate-500 text-[10px]">
                  <span>POSTGRESQL MAIN VOLUMES</span>
                  <span className="font-mono text-slate-800 dark:text-slate-200">23.8 GB / 100 GB</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-850 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: '23.8%' }}></div>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between font-bold text-slate-500 dark:text-slate-500 text-[10px]">
                  <span>REDIS HOT REPLICAS CACHE</span>
                  <span className="font-mono text-slate-800 dark:text-slate-200">512 MB / 2 GB</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-850 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500 rounded-full" style={{ width: '25.6%' }}></div>
                </div>
              </div>

              <div className="pt-2 space-y-2 text-[10px] text-slate-500 dark:text-slate-500 font-semibold border-t border-slate-100 dark:border-slate-800/60 mt-1">
                <div className="flex justify-between py-1">
                  <span>Datastore Primary Target</span>
                  <span className="font-bold text-slate-700 dark:text-slate-300">AWS us-east-1a</span>
                </div>
                <div className="flex justify-between py-1">
                  <span>Replication Node Scale</span>
                  <span className="font-bold text-slate-700 dark:text-slate-300">3 nodes Active</span>
                </div>
              </div>

              <button
                onClick={() => onToastMessage({ type: 'success', title: 'Database Optimized', text: 'Flushed transaction journals and index logs.' })}
                className="w-full py-2 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-extrabold rounded-xl transition-all"
              >
                Defragment storage nodes
              </button>

            </div>
          </div>

          {/* Secret Credentials */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="font-bold text-sm text-slate-800 dark:text-white flex items-center gap-2">
              <Key className="w-4 h-4 text-amber-500" />
            </h3>
            
            <div className="space-y-3 text-xs">
              <div className="space-y-1.5 font-semibold">
                <label className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Gateway Access API Key</label>
                <div className="flex gap-2">
                  <input
                    type="password"
                    value="••••••••••••••••••••••••••••••••"
                    disabled
                    className="flex-1 px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-400 border border-slate-200 dark:border-slate-800 rounded-xl text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => onToastMessage({ type: 'info', title: 'API Key Copied', text: 'Platform access credentials copied to clipboard.' })}
                      className="px-3.5 py-2 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-800 rounded-xl font-bold transition-all text-slate-600 dark:text-slate-300"
                  >
                    Copy
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
