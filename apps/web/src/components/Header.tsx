'use client';

import { Search, Bell, Globe, HelpCircle } from 'lucide-react';

export function Header() {
  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-10 shadow-sm">
      {/* Search Input */}
      <div className="flex items-center gap-3 bg-slate-100 px-3 py-1.5 rounded-lg text-slate-500 w-80">
        <Search className="w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Search Invoices, Customers, Employees, SKUs..."
          className="bg-transparent border-none outline-none text-sm w-full text-slate-800 placeholder-slate-400"
        />
      </div>

      {/* Right Header Actions */}
      <div className="flex items-center gap-4">
        <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        <div className="flex items-center gap-2 text-slate-600 bg-slate-50 px-3 py-1.5 rounded-md text-xs font-mono border border-slate-200">
          <Globe className="w-3.5 h-3.5 text-blue-600" />
          <span>Tenant: Global Enterprise Corp (USD)</span>
        </div>

        <button className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-700">
          <HelpCircle className="w-4 h-4" />
          <span>Documentation</span>
        </button>
      </div>
    </header>
  );
}
