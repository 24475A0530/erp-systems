'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  DollarSign,
  Users,
  Briefcase,
  ShoppingBag,
  Truck,
  Boxes,
  Factory,
  FolderKanban,
  ShieldCheck,
  Building2,
} from 'lucide-react';

const navItems = [
  { name: 'Executive Overview', href: '/', icon: LayoutDashboard },
  { name: 'Finance & Accounting', href: '/finance', icon: DollarSign },
  { name: 'Human Resources (HRMS)', href: '/hrms', icon: Users },
  { name: 'CRM & Pipeline', href: '/crm', icon: Briefcase },
  { name: 'Sales & Orders', href: '/sales', icon: ShoppingBag },
  { name: 'Procurement', href: '/procurement', icon: Truck },
  { name: 'Inventory & Stock', href: '/inventory', icon: Boxes },
  { name: 'Manufacturing (BOM)', href: '/manufacturing', icon: Factory },
  { name: 'Projects & Tasks', href: '/projects', icon: FolderKanban },
  { name: 'Security & Audit Logs', href: '/audit', icon: ShieldCheck },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-slate-900 text-slate-100 flex flex-col min-h-screen border-r border-slate-800">
      {/* Brand Header */}
      <div className="p-5 border-b border-slate-800 flex items-center gap-3">
        <div className="bg-blue-600 p-2 rounded-lg text-white">
          <Building2 className="w-6 h-6" />
        </div>
        <div>
          <h1 className="font-bold text-lg leading-tight tracking-wide">ENTERPRISE ERP</h1>
          <p className="text-xs text-slate-400 font-mono">v2.5 Monorepo Core</p>
        </div>
      </div>

      {/* Navigation items */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isActive
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-900/40'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* User profile footer */}
      <div className="p-4 border-t border-slate-800 bg-slate-950 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-white">Alexander Vance</p>
          <p className="text-xs text-slate-400">Chief System Admin</p>
        </div>
        <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
      </div>
    </aside>
  );
}
