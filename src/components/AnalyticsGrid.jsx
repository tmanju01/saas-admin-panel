import React, { useState } from 'react';
import { TrendingUp, Cpu, Server, Calendar, Clock, Globe } from 'lucide-react';
import { telemetryData } from '../data/mockData';

export default function AnalyticsGrid() {
  const [activeMetricTab, setActiveMetricTab] = useState('revenue');
  const { monthlyRevenue, categoryShare } = telemetryData;

  // Chart Coordinates Setup
  const width = 600;
  const height = 180;
  const paddingLeft = 45;
  const paddingRight = 15;
  const paddingTop = 15;
  const paddingBottom = 25;
  
  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  // Revenue & Tenant points calculation
  const values = monthlyRevenue.map(d => activeMetricTab === 'revenue' ? d.revenue : d.users);
  const maxVal = Math.max(...values) * 1.1;
  const minVal = Math.min(...values) * 0.9;
  const range = maxVal - minVal;

  const points = monthlyRevenue.map((d, i) => {
    const val = activeMetricTab === 'revenue' ? d.revenue : d.users;
    const x = paddingLeft + (i * (chartWidth / (monthlyRevenue.length - 1)));
    const y = paddingTop + chartHeight - ((val - minVal) / range) * chartHeight;
    return { x, y, month: d.month, val };
  });

  const pathD = points.reduce((acc, p, i) => {
    return i === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`;
  }, '');

  const areaD = `${pathD} L ${points[points.length - 1].x} ${height - paddingBottom} L ${points[0].x} ${height - paddingBottom} Z`;

  const yTicks = 4;
  const yTickValues = Array.from({ length: yTicks }, (_, i) => minVal + (range * (i / (yTicks - 1))));

  const nodeStats = [
    { region: 'US-West (San Francisco)', latency: '12ms', status: 'Healthy', load: 42 },
    { region: 'EU-Central (London)', latency: '38ms', status: 'Healthy', load: 68 },
    { region: 'AP-Northeast (Tokyo)', latency: '84ms', status: 'Healthy', load: 51 },
    { region: 'AP-Southeast (Sydney)', latency: '115ms', status: 'Healthy', load: 28 }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
      
      {/* 1. SIMPLE FINANCIAL & USER COHORT GROWTH CHART */}
      <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm flex flex-col justify-between min-h-[330px]">
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
            <div className="space-y-0.5">
              <h3 className="font-bold text-slate-800 dark:text-white text-sm tracking-tight">Growth & Revenue Telemetry</h3>
              <p className="text-[11px] text-slate-400 font-medium">Historical metrics for recurring revenue and active subscriptions</p>
            </div>
            
            {/* Toggler */}
            <div className="flex bg-slate-100 dark:bg-slate-950 p-1 rounded-lg text-xs font-semibold self-start sm:self-auto border border-slate-200/40 dark:border-slate-800">
              <button
                onClick={() => setActiveMetricTab('revenue')}
                className={`px-3 py-1 rounded-md transition-colors ${activeMetricTab === 'revenue' ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                MRR
              </button>
              <button
                onClick={() => setActiveMetricTab('users')}
                className={`px-3 py-1 rounded-md transition-colors ${activeMetricTab === 'users' ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Tenants
              </button>
            </div>
          </div>

          {/* Minimal Area SVG Chart */}
          <div className="relative w-full overflow-hidden select-none">
            <svg className="w-full h-auto" viewBox={`0 0 ${width} ${height}`} width="100%">
              {/* Chart Line Area */}
              <path d={areaD} fill="none" className="fill-indigo-50/20 dark:fill-indigo-950/10" />
              <path d={pathD} fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

              {/* Grid Lines */}
              {yTickValues.map((t, idx) => {
                const y = paddingTop + chartHeight - ((t - minVal) / range) * chartHeight;
                return (
                  <g key={idx}>
                    <line x1={paddingLeft} y1={y} x2={width - paddingRight} y2={y} stroke="currentColor" className="text-slate-100 dark:text-slate-800/80" strokeWidth="0.75" />
                    <text x={paddingLeft - 8} y={y + 3} textAnchor="end" className="text-[9px] fill-slate-400 dark:fill-slate-500 font-mono font-bold">
                      {activeMetricTab === 'revenue' ? `$${(t / 1000).toFixed(0)}k` : t.toFixed(0)}
                    </text>
                  </g>
                );
              })}

              {/* X Axis Labels */}
              {points.map((p, idx) => (
                <g key={idx}>
                  <text x={p.x} y={height - 5} textAnchor="middle" className="text-[9px] fill-slate-400 dark:fill-slate-500 font-bold font-mono">
                    {p.month}
                  </text>
                  <circle cx={p.x} cy={p.y} r="3" fill="#6366f1" />
                </g>
              ))}
            </svg>
          </div>
        </div>

        {/* Sync details */}
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between text-[10px] text-slate-400 font-mono font-bold select-none">
          <div className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span>Updated: Just now</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>Telemetry: Normal</span>
          </div>
        </div>

      </div>

      {/* 2. FLAT CLUSTER RESOURCES AND REGION TELEMETRY (NO MAPS/NEONS) */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm flex flex-col justify-between min-h-[330px]">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between mb-4 border-b border-slate-100 dark:border-slate-800 pb-2">
            <h3 className="font-bold text-slate-800 dark:text-white text-sm">Cluster Infrastructure Node</h3>
            <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[9px] font-extrabold uppercase">
              Online
            </span>
          </div>

          {/* Simple Resource Progress Bars */}
          <div className="space-y-3.5 mb-5 text-xs font-semibold">
            <div className="space-y-1">
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>CPU Cluster Utilization</span>
                <span className="font-mono text-indigo-500">58%</span>
              </div>
              <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden">
                <div className="h-full bg-indigo-600" style={{ width: '58%' }}></div>
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>RAM Node Allocations</span>
                <span className="font-mono text-indigo-500">74%</span>
              </div>
              <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden">
                <div className="h-full bg-indigo-600" style={{ width: '74%' }}></div>
              </div>
            </div>
          </div>

          {/* Regional latency table (Replaces the maps dashboard) */}
          <div className="space-y-2 border-t border-slate-100 dark:border-slate-800/80 pt-3.5">
            <h4 className="text-[10px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-1">
              <Globe className="w-3.5 h-3.5" />
              <span>Node Latency Directory</span>
            </h4>
            <div className="divide-y divide-slate-100 dark:divide-slate-800/50 text-[10px] font-medium">
              {nodeStats.map((n) => (
                <div key={n.region} className="py-2.5 flex items-center justify-between">
                  <span className="text-slate-600 dark:text-slate-500 font-bold">{n.region}</span>
                  <div className="flex gap-3 font-mono">
                    <span className="text-indigo-600 dark:text-indigo-400">{n.latency}</span>
                    <span className="text-slate-500 dark:text-slate-400">{n.status}</span>
                    <span className="text-slate-400 dark:text-slate-500">{n.load}% load</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

