import React from 'react';
import { CheckCircle, XCircle, AlertTriangle, Info } from 'lucide-react';

export default function Toast({ toast, onClose }) {
  if (!toast) return null;

  const renderToastIcon = (type) => {
    switch (type) {
      case 'success': return <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />;
      case 'error': return <XCircle className="w-5 h-5 text-rose-500 shrink-0" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />;
      default: return <Info className="w-5 h-5 text-indigo-500 shrink-0" />;
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3.5 p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl animate-slide-in-right min-w-[280px] max-w-sm">
      {renderToastIcon(toast.type)}
      <div className="flex-1 min-w-0 font-sans">
        <h4 className="font-extrabold text-slate-900 dark:text-white text-xs leading-none">{toast.title}</h4>
        <p className="text-[10px] text-slate-400 dark:text-slate-400 font-medium leading-normal mt-1">{toast.text}</p>
      </div>
      <button 
        onClick={onClose}
        className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 shrink-0 transition-colors"
      >
        <XCircle className="w-4.5 h-4.5" />
      </button>
    </div>
  );
}
