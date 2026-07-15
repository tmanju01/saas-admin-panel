import React from 'react';
import { Terminal, Pause, Play, Trash2 } from 'lucide-react';

export default function LiveLogsStream({
  liveLogs,
  isLogStreaming,
  setIsLogStreaming,
  logFilter,
  setLogFilter,
  onClearLogs,
  getLogColor
}) {
  return (
    <div className="space-y-4 animate-fade-in">
      
      {/* View Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <Terminal className="w-6 h-6 text-indigo-500 animate-pulse" />
            <span>Live Event Telemetry Stream</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
            Direct logging node outputs from core gateway APIs. Simulating production traffic.
          </p>
        </div>
        
        {/* Logs controls */}
        <div className="flex items-center gap-2">
          
          {/* Severity selector dropdown */}
          <div className="flex items-center gap-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-600 dark:text-slate-400">
            <span>Severity:</span>
            <select
              value={logFilter}
              onChange={(e) => setLogFilter(e.target.value)}
              className="bg-transparent font-bold focus:outline-none cursor-pointer text-slate-800 dark:text-slate-200"
            >
              <option value="all">All levels</option>
              <option value="info">Info</option>
              <option value="success">Success</option>
              <option value="warning">Warning</option>
              <option value="error">Error</option>
            </select>
          </div>

          {/* Pause / Play stream */}
          <button
            onClick={() => setIsLogStreaming(!isLogStreaming)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-all
              ${isLogStreaming 
                ? 'bg-amber-500/10 text-amber-500 border-amber-500/20 hover:bg-amber-500/20' 
                : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20 hover:bg-emerald-500/20'
              }
            `}
          >
            {isLogStreaming ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isLogStreaming ? 'Pause Stream' : 'Resume Stream'}</span>
          </button>

          {/* Clear stream */}
          <button
            onClick={onClearLogs}
            className="p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-rose-500/30 hover:text-rose-500 rounded-xl text-slate-400 transition-colors"
            title="Clear logs stack"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Terminal Viewport */}
      <div className="bg-slate-950 border border-slate-900 rounded-2xl overflow-hidden shadow-2xl flex flex-col h-[520px] font-mono">
        
        {/* Terminal toolbar header */}
        <div className="bg-slate-900/60 px-4 py-2.5 border-b border-slate-900 flex items-center justify-between text-slate-500 text-[10px] uppercase font-extrabold tracking-wider select-none">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
            <span className="ml-2 font-mono">gateway-telemetry-ingress.bin</span>
          </div>
          <span className="font-mono text-indigo-500">Active buffers: {liveLogs.length} events</span>
        </div>

        {/* Logs terminal body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2 select-text no-scrollbar">
          {liveLogs.length === 0 ? (
            <div className="h-full flex items-center justify-center text-slate-600 text-xs">
              No active telemetry logs available in buffer stream.
            </div>
          ) : (
            liveLogs
              .filter(l => logFilter === 'all' || l.type === logFilter)
              .map((log) => (
                <div 
                  key={log.id} 
                  className="flex items-start gap-4 text-[11px] leading-relaxed py-1 border-b border-slate-900/20 hover:bg-slate-900/10 transition-colors"
                >
                  <span className="text-slate-600 shrink-0 font-mono select-none">
                    {new Date(log.id).toISOString().split('T')[1].slice(0, 8)}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[9px] font-extrabold uppercase tracking-wider shrink-0 select-none border ${getLogColor(log.type)}`}>
                    {log.type}
                  </span>
                  <span className="text-slate-500 shrink-0 select-none font-mono">[{log.code}]</span>
                  <span className="text-slate-300 flex-1 break-all">{log.message}</span>
                </div>
              ))
          )}
        </div>
      </div>

    </div>
  );
}
