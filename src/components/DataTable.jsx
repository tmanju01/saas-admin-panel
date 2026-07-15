import React, { useState, useMemo, useEffect } from 'react';
import { 
  ChevronDown, 
  ChevronUp, 
  ChevronsLeft, 
  ChevronsRight, 
  ChevronLeft, 
  ChevronRight,
  Eye, 
  EyeOff, 
  Download, 
  Trash2, 
  Edit3, 
  UserCheck, 
  Search, 
  Filter, 
  RefreshCw,
  X,
  AlertCircle
} from 'lucide-react';
import { plans, statuses } from '../data/mockData';

export default function DataTable({ 
  customers: initialCustomers, 
  globalSearchQuery, 
  setGlobalSearchQuery,
  onToastMessage
}) {
  const [customers, setCustomers] = useState(initialCustomers);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Filters
  const [selectedPlan, setSelectedPlan] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [sortConfig, setSortConfig] = useState({ key: 'createdAt', direction: 'desc' });
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  
  // Selections
  const [selectedRows, setSelectedRows] = useState([]);
  const [expandedRows, setExpandedRows] = useState([]);
  
  // Columns Visibility
  const [columnVisibility, setColumnVisibility] = useState({
    id: false,
    name: true,
    company: true,
    plan: true,
    mrr: true,
    status: true,
    createdAt: true,
    usage: true,
    location: true
  });
  const [showColToggler, setShowColToggler] = useState(false);

  // Modals
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [deletingCustomer, setDeletingCustomer] = useState(null);
  const [isBulkDeleteOpen, setIsBulkDeleteOpen] = useState(false);

  useEffect(() => {
    setSearchQuery(globalSearchQuery);
    setCurrentPage(1);
  }, [globalSearchQuery]);

  const handleLocalSearchChange = (val) => {
    setSearchQuery(val);
    setGlobalSearchQuery(val);
    setCurrentPage(1);
  };

  const highlightText = (text, highlight) => {
    if (!highlight || !highlight.trim()) return <span>{text}</span>;
    const cleanHighlight = highlight.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
    const regex = new RegExp(`(${cleanHighlight})`, 'gi');
    const parts = String(text).split(regex);
    
    return (
      <span>
        {parts.map((part, i) => 
          regex.test(part) 
            ? <mark key={i} className="bg-indigo-100 text-indigo-900 rounded">{part}</mark>
            : part
        )}
      </span>
    );
  };

  const handleReset = () => {
    setSearchQuery('');
    setGlobalSearchQuery('');
    setSelectedPlan('All');
    setSelectedStatus('All');
    setSortConfig({ key: 'createdAt', direction: 'desc' });
    setCurrentPage(1);
    setSelectedRows([]);
    setExpandedRows([]);
    onToastMessage({ type: 'info', title: 'Filters Reset', text: 'All options cleared.' });
  };

  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    } else if (sortConfig.key === key && sortConfig.direction === 'desc') {
      direction = null;
    }
    setSortConfig({ key, direction });
  };

  const filteredCustomers = useMemo(() => {
    let result = [...customers];

    if (selectedPlan !== 'All') {
      result = result.filter(c => c.plan === selectedPlan);
    }

    if (selectedStatus !== 'All') {
      result = result.filter(c => c.status === selectedStatus);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(c => 
        c.name.toLowerCase().includes(query) ||
        c.email.toLowerCase().includes(query) ||
        c.company.toLowerCase().includes(query) ||
        c.plan.toLowerCase().includes(query) ||
        c.status.toLowerCase().includes(query) ||
        c.id.toLowerCase().includes(query) ||
        c.metadata.location.toLowerCase().includes(query)
      );
    }

    if (sortConfig.key && sortConfig.direction) {
      result.sort((a, b) => {
        let aValue = a[sortConfig.key];
        let bValue = b[sortConfig.key];

        if (sortConfig.key === 'usage') {
          aValue = a.usage.cpu;
          bValue = b.usage.cpu;
        } else if (sortConfig.key === 'location') {
          aValue = a.metadata.location;
          bValue = b.metadata.location;
        }

        if (aValue < bValue) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    return result;
  }, [customers, searchQuery, selectedPlan, selectedStatus, sortConfig]);

  const totalPages = Math.ceil(filteredCustomers.length / pageSize) || 1;
  const paginatedCustomers = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredCustomers.slice(startIndex, startIndex + pageSize);
  }, [filteredCustomers, currentPage, pageSize]);

  const handlePageSizeChange = (e) => {
    setPageSize(Number(e.target.value));
    setCurrentPage(1);
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      const visibleIds = paginatedCustomers.map(c => c.id);
      setSelectedRows(prev => [...new Set([...prev, ...visibleIds])]);
    } else {
      const visibleIds = paginatedCustomers.map(c => c.id);
      setSelectedRows(prev => prev.filter(id => !visibleIds.includes(id)));
    }
  };

  const handleSelectRow = (id) => {
    setSelectedRows(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const isRowSelected = (id) => selectedRows.includes(id);

  const toggleRowExpanded = (id) => {
    setExpandedRows(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleBulkStatusUpdate = (statusLabel) => {
    setCustomers(prev => 
      prev.map(c => selectedRows.includes(c.id) ? { ...c, status: statusLabel } : c)
    );
    setSelectedRows([]);
    onToastMessage({
      type: 'success',
      title: 'Bulk Status Updated',
      text: `Updated ${selectedRows.length} items to status ${statusLabel}.`
    });
  };

  const executeBulkDelete = () => {
    setCustomers(prev => prev.filter(c => !selectedRows.includes(c.id)));
    setSelectedRows([]);
    setIsBulkDeleteOpen(false);
    onToastMessage({
      type: 'error',
      title: 'Registries Removed',
      text: 'Deleted selected client entries successfully.'
    });
  };

  const executeSingleDelete = () => {
    setCustomers(prev => prev.filter(c => c.id !== deletingCustomer.id));
    setSelectedRows(prev => prev.filter(id => id !== deletingCustomer.id));
    setDeletingCustomer(null);
    onToastMessage({
      type: 'error',
      title: 'Registry Removed',
      text: `Removed database entry for ${deletingCustomer.company}.`
    });
  };

  const saveCustomerEdit = (e) => {
    e.preventDefault();
    setCustomers(prev => 
      prev.map(c => c.id === editingCustomer.id ? editingCustomer : c)
    );
    setEditingCustomer(null);
    onToastMessage({
      type: 'success',
      title: 'Registry Updated',
      text: `Saved configuration changes for ${editingCustomer.company}.`
    });
  };

  const handleCSVExport = () => {
    const listToExport = selectedRows.length > 0 
      ? customers.filter(c => selectedRows.includes(c.id))
      : filteredCustomers;
      
    if (listToExport.length === 0) {
      onToastMessage({ type: 'warning', title: 'Export Failed', text: 'No rows available for extraction.' });
      return;
    }

    const headers = ['User ID', 'Name', 'Email', 'Company', 'Plan', 'MRR', 'Status', 'Registered At', 'CPU %', 'Memory %', 'Geo Location', 'IP Address'];
    const rows = listToExport.map(c => [
      c.id, c.name, c.email, c.company, c.plan, c.mrr, c.status, c.createdAt, c.usage.cpu, c.usage.memory, c.metadata.location, c.metadata.ipAddress
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(e => e.map(val => `"${String(val).replace(/"/g, '""')}"`).join(','))].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `customer_export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    onToastMessage({
      type: 'success',
      title: 'Export Success',
      text: `Extracted ${listToExport.length} registries.`
    });
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm overflow-hidden flex flex-col">
      
      {/* 1. CONTROL PANEL TOOLBAR */}
      <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/40 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          
          {/* Search bar */}
          <div className="flex items-center gap-2 flex-1 min-w-[280px] max-w-sm">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search database..."
                value={searchQuery}
                onChange={(e) => handleLocalSearchChange(e.target.value)}
                className="w-full pl-9 pr-8 py-1.5 text-xs bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg focus:border-indigo-500 focus:outline-none"
              />
              {searchQuery && (
                <button 
                  onClick={() => handleLocalSearchChange('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-450 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Table Filters */}
          <div className="flex flex-wrap items-center gap-2">
            
            <div className="flex items-center gap-1 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-1.5 text-xs text-slate-600 dark:text-slate-400">
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={selectedPlan}
                onChange={(e) => { setSelectedPlan(e.target.value); setCurrentPage(1); }}
                className="bg-transparent focus:outline-none font-bold cursor-pointer text-slate-800 dark:text-slate-200"
              >
                <option value="All">All Licenses</option>
                {Object.keys(plans).map(p => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-1.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-600 dark:text-slate-400">
              <UserCheck className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={selectedStatus}
                onChange={(e) => { setSelectedStatus(e.target.value); setCurrentPage(1); }}
                className="bg-transparent focus:outline-none font-bold cursor-pointer text-slate-900 dark:text-slate-200"
              >
                <option value="All">All Statuses</option>
                {Object.keys(statuses).map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <button
              onClick={handleReset}
              className="p-1.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-400 hover:text-indigo-600 transition-colors"
              title="Reset query settings"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>

            {/* Toggle column configuration */}
            <div className="relative">
              <button
                onClick={() => setShowColToggler(!showColToggler)}
                className={`flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-slate-950 border rounded-lg text-xs font-bold transition-colors
                  ${showColToggler 
                    ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400' 
                    : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50'
                  }
                `}
              >
                {showColToggler ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>Columns</span>
              </button>

              {showColToggler && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-lg z-30 p-2.5 flex flex-col gap-1.5 animate-fade-in">
                  <div className="max-h-48 overflow-y-auto space-y-1">
                    {Object.keys(columnVisibility).map((col) => (
                      <label 
                        key={col} 
                        className="flex items-center gap-2 px-1.5 py-1 rounded hover:bg-slate-50 cursor-pointer text-xs select-none"
                      >
                        <input
                          type="checkbox"
                          checked={columnVisibility[col]}
                          onChange={() => setColumnVisibility(prev => ({ ...prev, [col]: !prev[col] }))}
                          className="rounded border-slate-300 dark:border-slate-700 text-indigo-600 focus:ring-indigo-500"
                        />
                        <span className="capitalize text-slate-600 dark:text-slate-300">
                          {col === 'mrr' ? 'MRR' : col === 'createdAt' ? 'Registration' : col}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={handleCSVExport}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white rounded-lg text-xs font-bold transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export</span>
            </button>

          </div>

        </div>

        {/* Bulk Action Panel Drawer */}
        {selectedRows.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 p-2 px-3 bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-lg text-xs">
            <div className="font-semibold text-slate-700 dark:text-slate-300">
              <span className="font-mono bg-slate-250 dark:bg-slate-900 px-2 py-0.5 rounded text-[10px] mr-1.5 font-bold">
                {selectedRows.length} selected
              </span>
              <span>Bulk Node Operations:</span>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded px-2 py-0.5 text-[11px] font-bold">
                <span className="text-slate-400">Status:</span>
                <select
                  onChange={(e) => {
                    if (e.target.value !== '') {
                      handleBulkStatusUpdate(e.target.value);
                      e.target.value = '';
                    }
                  }}
                  className="bg-transparent font-bold focus:outline-none cursor-pointer text-slate-800 dark:text-slate-200"
                  defaultValue=""
                >
                  <option value="" disabled>Choose...</option>
                  {Object.keys(statuses).map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <button
                onClick={() => setIsBulkDeleteOpen(true)}
                className="flex items-center gap-1 px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded"
              >
                <Trash2 className="w-3 h-3" />
                <span>Shutdown</span>
              </button>

              <button onClick={() => setSelectedRows([])} className="text-slate-400 hover:text-slate-600 ml-1">
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

      </div>

      {/* 2. REGISTRY DATA TABLE VIEWPORT */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs">
          
          <thead className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 select-none text-[10px] font-bold text-slate-450 dark:text-slate-500 uppercase tracking-wider">
            <tr>
              <th className="p-3 w-10">
                <input
                  type="checkbox"
                  onChange={handleSelectAll}
                  checked={paginatedCustomers.length > 0 && paginatedCustomers.every(c => selectedRows.includes(c.id))}
                  className="rounded border-slate-300 dark:border-slate-700 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                />
              </th>
              
              <th className="p-3 w-10"></th>

              {columnVisibility.id && (
                <th className="p-3 cursor-pointer hover:bg-slate-100/50 dark:hover:bg-slate-800/30" onClick={() => requestSort('id')}>
                  <span>ID</span>
                </th>
              )}

              {columnVisibility.name && (
                <th className="p-3 cursor-pointer hover:bg-slate-100/50 dark:hover:bg-slate-800/30" onClick={() => requestSort('name')}>
                  <span>Administrator</span>
                </th>
              )}

              {columnVisibility.company && (
                <th className="p-3 cursor-pointer hover:bg-slate-100/50 dark:hover:bg-slate-800/30" onClick={() => requestSort('company')}>
                  <span>Company</span>
                </th>
              )}

              {columnVisibility.plan && (
                <th className="p-3 cursor-pointer hover:bg-slate-100/50 dark:hover:bg-slate-800/30" onClick={() => requestSort('plan')}>
                  <span>License</span>
                </th>
              )}

              {columnVisibility.mrr && (
                <th className="p-3 cursor-pointer hover:bg-slate-100/50 dark:hover:bg-slate-800/30 text-right" onClick={() => requestSort('mrr')}>
                  <span>MRR</span>
                </th>
              )}

              {columnVisibility.status && (
                <th className="p-3 cursor-pointer hover:bg-slate-100/50 dark:hover:bg-slate-800/30" onClick={() => requestSort('status')}>
                  <span>Status</span>
                </th>
              )}

              {columnVisibility.usage && (
                <th className="p-3 cursor-pointer hover:bg-slate-100/50 dark:hover:bg-slate-800/30" onClick={() => requestSort('usage')}>
                  <span>Resource Use</span>
                </th>
              )}

              {columnVisibility.location && (
                <th className="p-3 cursor-pointer hover:bg-slate-100/50 dark:hover:bg-slate-800/30" onClick={() => requestSort('location')}>
                  <span>Deploy Region</span>
                </th>
              )}

              {columnVisibility.createdAt && (
                <th className="p-3 cursor-pointer hover:bg-slate-100/50 dark:hover:bg-slate-800/30" onClick={() => requestSort('createdAt')}>
                  <span>Signed Up</span>
                </th>
              )}

              <th className="p-3 pr-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-150 dark:divide-slate-800 text-slate-700 dark:text-slate-350">
            {paginatedCustomers.length === 0 ? (
              <tr>
                <td colSpan={11} className="p-12 text-center text-slate-450 bg-slate-50/10">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <AlertCircle className="w-6 h-6 text-slate-400" />
                    <p className="font-semibold text-sm">No customers matched filters</p>
                    <button onClick={handleReset} className="text-xs text-indigo-500 font-bold hover:underline">
                      Reset Filter Criteria
                    </button>
                  </div>
                </td>
              </tr>
            ) : (
              paginatedCustomers.map((customer) => {
                const isSelected = isRowSelected(customer.id);
                const isExpanded = expandedRows.includes(customer.id);
                const planTheme = plans[customer.plan];
                const statusTheme = statuses[customer.status] || { color: 'bg-slate-100 text-slate-750' };

                return (
                  <React.Fragment key={customer.id}>
                    {/* Normal Row */}
                    <tr 
                      className={`hover:bg-slate-50 dark:hover:bg-slate-800/50 border-slate-200 dark:border-slate-800
                        ${isSelected ? 'bg-indigo-50/20 dark:bg-indigo-950/10' : ''}
                        ${isExpanded ? 'bg-slate-50/40 dark:bg-slate-900/10' : ''}
                      `}
                    >
                      {/* Selection */}
                      <td className="p-3">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleSelectRow(customer.id)}
                          className="rounded border-slate-300 dark:border-slate-700 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                        />
                      </td>

                      {/* Expand Button */}
                      <td className="p-3 text-center">
                        <button 
                          onClick={() => toggleRowExpanded(customer.id)}
                          className="text-slate-400 hover:text-slate-600 transition-colors"
                        >
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                      </td>

                      {columnVisibility.id && (
                        <td className="p-3 font-mono text-[10px] text-slate-400">
                          {highlightText(customer.id, searchQuery)}
                        </td>
                      )}

                      {columnVisibility.name && (
                        <td className="p-3">
                          <div className="flex flex-col">
                            <span className="font-bold text-slate-900 dark:text-white">
                              {highlightText(customer.name, searchQuery)}
                            </span>
                            <span className="text-[10px] text-slate-400 font-mono mt-0.5">
                              {highlightText(customer.email, searchQuery)}
                            </span>
                          </div>
                        </td>
                      )}

                      {columnVisibility.company && (
                        <td className="p-3 font-semibold text-slate-800 dark:text-slate-300">
                          {highlightText(customer.company, searchQuery)}
                        </td>
                      )}

                      {columnVisibility.plan && (
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded text-[9px] font-extrabold uppercase ${planTheme.color}`}>
                            {customer.plan}
                          </span>
                        </td>
                      )}

                      {columnVisibility.mrr && (
                        <td className="p-3 text-right font-bold font-mono text-slate-800 dark:text-slate-100">
                          ${customer.mrr.toLocaleString()}
                        </td>
                      )}

                      {columnVisibility.status && (
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded-full border text-[9px] font-extrabold uppercase ${statusTheme.color}`}>
                            {customer.status}
                          </span>
                        </td>
                      )}

                      {/* Resource Utilization - Clean simplified Text (No fancy meter bars) */}
                      {columnVisibility.usage && (
                        <td className="p-3 font-mono text-[10px] text-slate-600 dark:text-slate-400">
                          CPU: <strong className="text-slate-800 dark:text-slate-200">{customer.usage.cpu}%</strong> | MEM: <strong className="text-slate-800 dark:text-slate-200">{customer.usage.memory}%</strong>
                        </td>
                      )}

                      {columnVisibility.location && (
                        <td className="p-3 text-slate-600 dark:text-slate-400">
                          {highlightText(customer.metadata.location, searchQuery)}
                        </td>
                      )}

                      {columnVisibility.createdAt && (
                        <td className="p-3 text-slate-500 font-mono">
                          {customer.createdAt}
                        </td>
                      )}

                      {/* Row actions */}
                      <td className="p-3 pr-4 text-right select-none">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => setEditingCustomer({ ...customer })}
                            className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-slate-500 hover:text-indigo-600 transition-colors"
                            title="Edit"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setDeletingCustomer(customer)}
                            className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-slate-500 hover:text-rose-500 transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>

                    {/* Expandable details list (No maps or complex charts) */}
                    {isExpanded && (
                      <tr className="bg-slate-50/30 dark:bg-slate-950/10">
                        <td colSpan={11} className="p-4 pl-12 border-t border-b border-slate-150 dark:border-slate-800/60">
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs leading-relaxed">
                            
                            {/* Node specs */}
                            <div className="space-y-1.5">
                              <h4 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Node Deployment Specs</h4>
                              <div className="divide-y divide-slate-100 dark:divide-slate-800/40 text-slate-700 dark:text-slate-350">
                                <div className="flex justify-between py-1"><span className="text-slate-450">Environment</span><span className="font-semibold">{customer.metadata.environment}</span></div>
                                <div className="flex justify-between py-1"><span className="text-slate-450">Server OS</span><span className="font-semibold font-mono text-[9px]">{customer.metadata.serverOS}</span></div>
                                <div className="flex justify-between py-1"><span className="text-slate-450">Ingress IP</span><span className="font-mono font-semibold">{customer.metadata.ipAddress}</span></div>
                              </div>
                            </div>

                            {/* Ingress logs info */}
                            <div className="space-y-1.5">
                              <h4 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Cluster Operations</h4>
                              <div className="divide-y divide-slate-100 dark:divide-slate-800/40 text-slate-700 dark:text-slate-350">
                                <div className="flex justify-between py-1"><span className="text-slate-450">Total Ingress Requests</span><span className="font-mono font-semibold">{customer.usage.apiCalls.toLocaleString()}</span></div>
                                <div className="flex justify-between py-1"><span className="text-slate-450">Support Tickets</span><span className="font-semibold">{customer.metadata.supportTickets} tickets</span></div>
                                <div className="flex justify-between py-1"><span className="text-slate-450">Last Active Check</span><span className="font-mono text-[10px]">{new Date(customer.metadata.lastLogin).toLocaleString()}</span></div>
                              </div>
                            </div>

                            {/* JSON Metadata viewer */}
                            <div className="flex flex-col gap-1.5">
                              <h4 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Registry JSON Metadata</h4>
                              <pre className="p-2.5 bg-slate-950 text-slate-300 font-mono text-[9px] rounded-lg overflow-x-auto max-h-32 border border-slate-900">
                                {JSON.stringify({
                                  id: customer.id,
                                  address: customer.metadata.billingAddress,
                                  geo: customer.metadata.location
                                }, null, 2)}
                              </pre>
                            </div>

                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* 3. PAGINATED CONTROLS */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-slate-500 select-none">
        
        <div className="flex items-center gap-2">
          <span>Show</span>
          <select
            value={pageSize}
            onChange={handlePageSizeChange}
            className="px-1.5 py-0.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded font-semibold text-slate-800 dark:text-slate-200 focus:outline-none cursor-pointer"
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
          <span>of {filteredCustomers.length} clients</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setCurrentPage(1)}
            disabled={currentPage === 1}
            className="p-1.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded hover:border-indigo-500 transition-colors disabled:opacity-40 disabled:pointer-events-none"
          >
              <ChevronsLeft className="w-3.5 h-3.5 text-slate-600" />
            </button>
            
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="p-1.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded hover:border-indigo-500 transition-colors disabled:opacity-40 disabled:pointer-events-none"
            >
              <ChevronLeft className="w-3.5 h-3.5 text-slate-600" />
            </button>

          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="p-1.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded hover:border-indigo-500 transition-colors disabled:opacity-40 disabled:pointer-events-none"
          >
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
          </button>

          <button
            onClick={() => setCurrentPage(totalPages)}
            disabled={currentPage === totalPages}
            className="p-1.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded hover:border-indigo-500 transition-colors disabled:opacity-40 disabled:pointer-events-none"
          >
            <ChevronsRight className="w-3.5 h-3.5 text-slate-600" />
          </button>
        </div>

      </div>

      {/* 4. ACTION CONFIRMATION MODALS */}

      {/* Profile editor form modal */}
      {editingCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg w-full max-w-lg shadow-xl overflow-hidden">
            
            <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
              <h3 className="font-bold text-slate-800 dark:text-white text-sm">
                Edit Customer Registry Node
              </h3>
              <button onClick={() => setEditingCustomer(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={saveCustomerEdit} className="p-5 space-y-4 text-xs font-semibold">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-slate-450 uppercase tracking-wider">Client ID</label>
                  <input
                    type="text"
                    value={editingCustomer.id}
                    disabled
                    className="w-full px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-400 border border-slate-200 dark:border-slate-800 rounded text-xs font-mono"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-slate-450 uppercase tracking-wider">Company</label>
                  <input
                    type="text"
                    value={editingCustomer.company}
                    onChange={(e) => setEditingCustomer({ ...editingCustomer, company: e.target.value })}
                    required
                    className="w-full px-3 py-1.5 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 rounded text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Contact Person</label>
                  <input
                    type="text"
                    value={editingCustomer.name}
                    onChange={(e) => setEditingCustomer({ ...editingCustomer, name: e.target.value })}
                    required
                    className="w-full px-3 py-1.5 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 rounded text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">API Email</label>
                  <input
                    type="email"
                    value={editingCustomer.email}
                    onChange={(e) => setEditingCustomer({ ...editingCustomer, email: e.target.value })}
                    required
                    className="w-full px-3 py-1.5 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 rounded text-xs font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Plan</label>
                  <select
                    value={editingCustomer.plan}
                    onChange={(e) => {
                      const selPlan = e.target.value;
                      const price = plans[selPlan].price;
                      setEditingCustomer({ ...editingCustomer, plan: selPlan, mrr: price });
                    }}
                    className="w-full px-2 py-1.5 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 rounded text-xs cursor-pointer font-bold"
                  >
                    {Object.keys(plans).map(p => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">MRR Price ($)</label>
                  <input
                    type="number"
                    value={editingCustomer.mrr}
                    onChange={(e) => setEditingCustomer({ ...editingCustomer, mrr: Number(e.target.value) })}
                    required
                    className="w-full px-3 py-1.5 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 rounded text-xs font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Status</label>
                  <select
                    value={editingCustomer.status}
                    onChange={(e) => setEditingCustomer({ ...editingCustomer, status: e.target.value })}
                    className="w-full px-2 py-1.5 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 rounded text-xs cursor-pointer font-bold"
                  >
                    {Object.keys(statuses).map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Deployment Location</label>
                <input
                  type="text"
                  value={editingCustomer.metadata.location}
                  onChange={(e) => setEditingCustomer({ 
                    ...editingCustomer, 
                    metadata: { ...editingCustomer.metadata, location: e.target.value } 
                  })}
                  required
                  className="w-full px-3 py-1.5 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 rounded text-xs"
                />
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3.5">
                <button
                  type="button"
                  onClick={() => setEditingCustomer(null)}
                  className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded text-xs transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded text-xs shadow-sm transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Single delete confirmation */}
      {deletingCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 select-none">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg w-full max-w-sm shadow-xl p-5 space-y-4">
            <div className="text-center space-y-2">
              <h3 className="font-bold text-slate-800 dark:text-white">Deprovision Customer Registry?</h3>
              <p className="text-xs text-slate-450 leading-normal">
                You are about to deprovision the node configuration for <strong className="text-slate-800 dark:text-slate-200">{deletingCustomer.company}</strong>. Access keys and backups will be suspended.
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setDeletingCustomer(null)}
                className="flex-1 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-300 font-bold rounded text-xs"
              >
                No, Retain
              </button>
              <button
                onClick={executeSingleDelete}
                className="flex-1 py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded text-xs shadow-sm"
              >
                Yes, Deprovision
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bulk delete confirmation */}
      {isBulkDeleteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 select-none">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg w-full max-w-sm shadow-xl p-5 space-y-4">
            <div className="text-center space-y-2">
              <h3 className="font-bold text-slate-800 dark:text-white">Deprovision Multiple Registries?</h3>
              <p className="text-xs text-slate-400 leading-normal">
                Are you sure you want to shutdown <strong className="text-slate-900 dark:text-slate-200">{selectedRows.length} active node clusters</strong>? Server access and webhooks will terminate immediately.
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setIsBulkDeleteOpen(false)}
                className="flex-1 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-300 font-bold rounded text-xs"
              >
                Cancel
              </button>
              <button
                onClick={executeBulkDelete}
                className="flex-1 py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded text-xs"
              >
                Confirm Shutdown
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
