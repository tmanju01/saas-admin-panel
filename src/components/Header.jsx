import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, 
  Search, 
  Bell, 
  Sun, 
  Moon, 
  Check, 
  ExternalLink,
  LogOut,
  User,
  Activity
} from 'lucide-react';
import { mockActivityLogs } from '../data/mockData';

export default function Header({ 
  darkMode, 
  setDarkMode, 
  setMobileOpen, 
  globalSearchQuery, 
  setGlobalSearchQuery,
  setActiveTab
}) {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifications, setNotifications] = useState(mockActivityLogs.slice(0, 5));
  const [unreadCount, setUnreadCount] = useState(3);

  const notifRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setNotificationsOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const markAllRead = () => {
    setUnreadCount(0);
  };

  const getLogIconStyle = (type) => {
    switch (type) {
      case 'success': return 'text-emerald-500 bg-emerald-500/10';
      case 'warning': return 'text-amber-500 bg-amber-500/10';
      case 'error': return 'text-rose-500 bg-rose-500/10';
      default: return 'text-slate-500 bg-slate-500/10';
    }
  };

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-6 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
      
      {/* Mobile Menu & Global Search */}
      <div className="flex items-center gap-4 flex-1 max-w-lg">
        <button 
          onClick={() => setMobileOpen(true)}
          className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-500 lg:hidden transition-colors"
        >
          <Menu className="w-4 h-4" />
        </button>

        {/* Global Search Bar */}
        <div className="relative w-full hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search dashboard registers..."
            value={globalSearchQuery}
            onChange={(e) => setGlobalSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 rounded-lg focus:outline-none focus:ring-0 transition-all"
          />
        </div>
      </div>

      {/* Profile & Notifications Toolbar */}
      <div className="flex items-center gap-3">
        
        {/* Toggle Theme */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          title="Toggle Theme"
        >
          {darkMode ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-indigo-500" />}
        </button>

        {/* System Alert Bell */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors relative"
            title="System events"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-indigo-500 rounded-full ring-2 ring-white dark:ring-slate-900"></span>
            )}
          </button>

          {/* Alert list */}
          {notificationsOpen && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-lg z-50 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/40">
                <span className="font-bold text-xs text-slate-800 dark:text-white">Active Logs Telemetry</span>
                {unreadCount > 0 && (
                  <button 
                    onClick={markAllRead}
                    className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    Mark as read
                  </button>
                )}
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800/80 max-h-72 overflow-y-auto">
                {notifications.map((log) => (
                  <div key={log.id} className="p-3 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors flex gap-2.5 items-start">
                    <div className={`p-1 rounded shrink-0 ${getLogIconStyle(log.type)}`}>
                      <Activity className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex-1 min-w-0 text-[11px] leading-normal">
                      <p className="text-slate-600 dark:text-slate-400">{log.message}</p>
                      <span className="text-[9px] text-slate-400 font-mono mt-0.5 inline-block">{log.time}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-2 border-t border-slate-200 dark:border-slate-800 text-center bg-slate-50 dark:bg-slate-950/20">
                <button 
                  onClick={() => { setNotificationsOpen(false); setActiveTab('logs'); }}
                  className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                >
                  <span>View stream logs</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Divider line */}
        <span className="h-4 w-px bg-slate-200 dark:bg-slate-800 mx-0.5"></span>

        {/* User profile dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 p-1 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
          >
            <div className="w-6 h-6 rounded bg-slate-800 text-white font-bold text-xs flex items-center justify-center">
              AD
            </div>
            <span className="hidden md:inline text-xs font-bold text-slate-700 dark:text-slate-300">Admin</span>
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-lg z-50 overflow-hidden">
              <div className="p-3 border-b border-slate-200 dark:border-slate-800">
                <p className="text-[10px] text-slate-400 leading-none">Signed in as</p>
                <p className="text-xs font-bold text-slate-700 dark:text-slate-200 truncate mt-1">admin@marinapy.io</p>
              </div>
              <div className="p-1">
                <button 
                  onClick={() => { setProfileOpen(false); setActiveTab('settings'); }}
                  className="flex items-center w-full px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800 hover:text-slate-900 rounded-lg transition-colors gap-2"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>Profile Config</span>
                </button>
              </div>
              <div className="p-1 border-t border-slate-200 dark:border-slate-800">
                <button 
                  onClick={() => alert('Mock logout. Session remains active.')}
                  className="flex items-center w-full px-3 py-1.5 text-xs text-rose-600 hover:bg-rose-500/5 rounded-lg transition-colors gap-2"
                >
                  <LogOut className="w-3.5 h-3.5 text-rose-450" />
                  <span>Sign out</span>
                </button>
              </div>
            </div>
          )}
        </div>

      </div>

    </header>
  );
}
