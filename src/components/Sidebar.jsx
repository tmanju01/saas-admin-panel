import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  BarChart3, 
  Terminal, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  Shield
} from 'lucide-react';

export default function Sidebar({ 
  isCollapsed, 
  setIsCollapsed, 
  activeTab, 
  setActiveTab,
  mobileOpen,
  setMobileOpen
}) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'customers', label: 'Customers Registry', icon: Users, badge: '105' },
    { id: 'analytics', label: 'Visual Analytics', icon: BarChart3 },
    { id: 'logs', label: 'System Telemetry', icon: Terminal },
    { id: 'settings', label: 'Control Center', icon: Settings },
  ];

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar Panel */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 flex flex-col h-full bg-slate-900 text-slate-400 border-r border-slate-800 transition-all duration-200 ease-in-out
          ${isCollapsed ? 'w-20' : 'w-64'} 
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Header / Logo */}
        <div className="flex items-center justify-between h-16 px-5 border-b border-slate-800">
          <div className="flex items-center gap-3.5 overflow-hidden">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-600 text-white shrink-0">
              <Shield className="w-4 h-4" />
            </div>
            {!isCollapsed && (
              <span className="font-bold text-white tracking-tight text-sm select-none">MarinaPy Core</span>
            )}
          </div>
          
          {/* Collapse button */}
          <button 
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden lg:flex items-center justify-center w-5 h-5 rounded border border-slate-800 bg-slate-950 text-slate-500 hover:text-white transition-colors"
          >
            {isCollapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Navigation list */}
        <nav className="flex-1 p-3 space-y-1.5 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                type="button"
                key={item.id}
                onClick={() => handleTabClick(item.id)}
                className={`flex items-center w-full px-3 py-2 rounded-lg text-xs font-semibold transition-colors group relative
                  ${isActive 
                    ? 'bg-slate-800 text-white shadow-sm' 
                    : 'hover:bg-slate-800/50 hover:text-slate-205 text-slate-400'
                  }
                `}
              >
                <Icon className={`w-4 h-4 shrink-0 transition-colors
                  ${isActive ? 'text-indigo-400' : 'text-slate-500 group-hover:text-slate-300'}
                `} />
                
                {!isCollapsed && (
                  <span className="ml-3 truncate">{item.label}</span>
                )}

                {item.badge && !isCollapsed && (
                  <span className="ml-auto px-1.5 py-0.5 text-[9px] font-bold rounded-md bg-slate-800 text-slate-400">
                    {item.badge}
                  </span>
                )}

                {isCollapsed && (
                  <div className="absolute left-full ml-4 px-2 py-1 bg-slate-950 text-white text-[10px] rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50 whitespace-nowrap border border-slate-800">
                    {item.label}
                  </div>
                )}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/40 text-[10px] text-slate-500 font-mono text-center select-none">
          {!isCollapsed ? (
            <span>Node Status: Secure</span>
          ) : (
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
          )}
        </div>

      </aside>
    </>
  );
}
