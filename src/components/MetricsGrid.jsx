import React from 'react';
import { 
  DollarSign, 
  Users, 
  Activity, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight 
} from 'lucide-react';

export default function MetricsGrid() {
  const metrics = [
    {
      id: 'mrr',
      title: 'Monthly Recurring Revenue',
      value: '$112,000',
      change: '+18.4%',
      trend: 'up',
      detail: 'vs. $94,600',
      icon: DollarSign,
      color: 'text-indigo-600 bg-indigo-50 dark:text-indigo-400 dark:bg-indigo-950/40',
      sparkline: [38, 42, 54, 61, 78, 94, 112],
      strokeColor: '#6366f1'
    },
    {
      id: 'active_users',
      title: 'Active Core Tenants',
      value: '4,100',
      change: '+20.5%',
      trend: 'up',
      detail: 'vs. 3,400',
      icon: Users,
      color: 'text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-950/40',
      sparkline: [25, 29, 36, 43, 55, 68, 82],
      strokeColor: '#10b981'
    },
    {
      id: 'server_load',
      title: 'Avg. Cluster Telemetry Load',
      value: '48.2%',
      change: '-5.1%',
      trend: 'down',
      detail: 'optimized status',
      icon: Activity,
      color: 'text-sky-600 bg-sky-50 dark:text-sky-400 dark:bg-sky-950/40',
      sparkline: [62, 58, 65, 52, 49, 44, 48],
      strokeColor: '#0ea5e9'
    },
    {
      id: 'conversion',
      title: 'Trial to Paid Ratio',
      value: '24.8%',
      change: '+2.3%',
      trend: 'up',
      detail: '14-day cohort avg',
      icon: TrendingUp,
      color: 'text-violet-600 bg-violet-50 dark:text-violet-400 dark:bg-violet-950/40',
      sparkline: [21, 22, 21, 23, 22, 23, 24.8],
      strokeColor: '#8b5cf6'
    }
  ];

  const getPolylinePoints = (data, width, height, maxVal) => {
    const step = width / (data.length - 1);
    return data.map((val, index) => {
      const x = index * step;
      const y = height - (val / maxVal) * (height - 4) - 2;
      return `${x},${y}`;
    }).join(' ');
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {metrics.map((m) => {
        const Icon = m.icon;
        const maxVal = Math.max(...m.sparkline) * 1.2;
        const points = getPolylinePoints(m.sparkline, 100, 30, maxVal);
        
        return (
          <div 
            key={m.id}
            className="p-5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between h-32"
          >
            {/* Top Row */}
            <div className="flex items-start justify-between">
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] font-bold text-slate-450 dark:text-slate-500 uppercase tracking-wider truncate">
                  {m.title}
                </span>
                <span className="text-xl font-bold text-slate-900 dark:text-white mt-1 tracking-tight">
                  {m.value}
                </span>
              </div>
              <div className={`p-2 rounded-lg shrink-0 ${m.color}`}>
                <Icon className="w-4.5 h-4.5" />
              </div>
            </div>

            {/* Bottom Row */}
            <div className="flex items-end justify-between mt-2 pt-2 border-t border-slate-100 dark:border-slate-800/50">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className={`inline-flex items-center text-[10px] font-extrabold px-1 rounded
                  ${m.trend === 'up' 
                    ? 'text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-950/20' 
                    : 'text-rose-600 bg-rose-50 dark:text-rose-400 dark:bg-rose-950/20'
                  }
                `}>
                  {m.change}
                </span>
                <span className="text-[9px] text-slate-400 dark:text-slate-500 truncate">
                  {m.detail}
                </span>
              </div>

              {/* Minimal SVG Sparkline */}
              <div className="w-14 h-6 shrink-0 select-none">
                <svg className="w-full h-full" viewBox="0 0 100 30" preserveAspectRatio="none">
                  <polyline
                    fill="none"
                    stroke={m.strokeColor}
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={points}
                  />
                </svg>
              </div>

            </div>

          </div>
        );
      })}
    </div>
  );
}
