import React from 'react';
import { ArrowRight, Users, Sparkles } from 'lucide-react';
import { plans, statuses } from '../data/mockData';

export default function RecentCustomers({ customers, onNavigateToRegistry }) {
  // Get 5 most recent customers (by sorting sign-up dates descending)
  const recentList = [...customers]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4 animate-slide-up">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Users className="w-4.5 h-4.5 text-indigo-500" />
          <h3 className="font-bold text-slate-900 dark:text-white text-sm">Recent Tenant Registrations</h3>
        </div>
        <button
          onClick={onNavigateToRegistry}
          className="flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
        >
          <span>View complete registry</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Simple List */}
      <div className="divide-y divide-slate-100 dark:divide-slate-800/60">
        {recentList.map((customer) => {
          const planTheme = plans[customer.plan];
          const statusTheme = statuses[customer.status] || { color: 'bg-slate-100 text-slate-700' };
          
          return (
            <div 
              key={customer.id} 
              className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs"
            >
              {/* User Identity */}
              <div className="flex items-center gap-3 min-w-0 sm:w-1/3">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 font-bold flex items-center justify-center shrink-0">
                  {customer.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-slate-900 dark:text-white truncate">{customer.name}</p>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 truncate">{customer.email}</p>
                </div>
              </div>

              {/* Company Info */}
              <div className="sm:w-1/4 font-semibold text-slate-700 dark:text-slate-350">
                {customer.company}
              </div>

              {/* License Tier */}
              <div className="sm:w-1/6">
                <span className={`px-2 py-0.5 rounded-lg text-[9px] font-extrabold tracking-wider uppercase ${planTheme.color}`}>
                  {customer.plan}
                </span>
              </div>

              {/* Node Status */}
              <div className="sm:w-1/6">
                <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[9px] font-extrabold tracking-wider uppercase ${statusTheme.color}`}>
                  <span className="w-1 h-1 rounded-full bg-current"></span>
                  {customer.status}
                </span>
              </div>
              
            </div>
          );
        })}
      </div>

    </div>
  );
}
