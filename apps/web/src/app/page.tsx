import { KpiCard } from '@/components/KpiCard';
import { DollarSign, Users, Briefcase, Boxes, Truck, Factory, FolderKanban, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export default function ExecutiveOverview() {
  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 p-6 rounded-2xl text-white shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Global Enterprise ERP Operations Center</h2>
          <p className="text-sm text-slate-300 mt-1">Real-time enterprise dashboard across 10 active operational modules.</p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/finance"
            className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors shadow"
          >
            Create Invoice
          </Link>
          <Link
            href="/hrms"
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            Manage Workforce
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <KpiCard title="Total YTD Revenue" value="$18,700.00" subtitle="Paid Sales Invoices" icon={DollarSign} trend="+14.2%" trendType="positive" />
        <KpiCard title="Active Workforce" value="5 Employees" subtitle="100% Present Today" icon={Users} trend="+1 New Hire" trendType="positive" />
        <KpiCard title="CRM Opportunity Pipeline" value="$120,000.00" subtitle="1 Lead in Qualification" icon={Briefcase} trend="+25.0%" trendType="positive" />
        <KpiCard title="Total Stock Quantity" value="125 Units" subtitle="2 Active Warehouses" icon={Boxes} trend="Optimal Stock" trendType="neutral" />
      </div>

      {/* Secondary Modules Quick Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Module Status List */}
        <div className="lg:col-span-2 bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">Active Enterprise Modules</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link href="/finance" className="p-4 rounded-lg border border-slate-100 bg-slate-50 hover:bg-blue-50/50 hover:border-blue-200 transition-all flex items-center gap-3">
              <DollarSign className="w-5 h-5 text-emerald-600" />
              <div>
                <h4 className="font-semibold text-sm text-slate-800">Finance & General Ledger</h4>
                <p className="text-xs text-slate-500">Accounts, Invoices & Payments</p>
              </div>
            </Link>

            <Link href="/hrms" className="p-4 rounded-lg border border-slate-100 bg-slate-50 hover:bg-blue-50/50 hover:border-blue-200 transition-all flex items-center gap-3">
              <Users className="w-5 h-5 text-blue-600" />
              <div>
                <h4 className="font-semibold text-sm text-slate-800">HRMS & Payroll</h4>
                <p className="text-xs text-slate-500">Employee Directory & Attendance</p>
              </div>
            </Link>

            <Link href="/crm" className="p-4 rounded-lg border border-slate-100 bg-slate-50 hover:bg-blue-50/50 hover:border-blue-200 transition-all flex items-center gap-3">
              <Briefcase className="w-5 h-5 text-purple-600" />
              <div>
                <h4 className="font-semibold text-sm text-slate-800">CRM & Customers</h4>
                <p className="text-xs text-slate-500">Leads & Deals Pipeline</p>
              </div>
            </Link>

            <Link href="/inventory" className="p-4 rounded-lg border border-slate-100 bg-slate-50 hover:bg-blue-50/50 hover:border-blue-200 transition-all flex items-center gap-3">
              <Boxes className="w-5 h-5 text-amber-600" />
              <div>
                <h4 className="font-semibold text-sm text-slate-800">Inventory & Warehouses</h4>
                <p className="text-xs text-slate-500">Stock Movements & SKUs</p>
              </div>
            </Link>

            <Link href="/procurement" className="p-4 rounded-lg border border-slate-100 bg-slate-50 hover:bg-blue-50/50 hover:border-blue-200 transition-all flex items-center gap-3">
              <Truck className="w-5 h-5 text-indigo-600" />
              <div>
                <h4 className="font-semibold text-sm text-slate-800">Procurement & POs</h4>
                <p className="text-xs text-slate-500">Suppliers & Purchase Orders</p>
              </div>
            </Link>

            <Link href="/manufacturing" className="p-4 rounded-lg border border-slate-100 bg-slate-50 hover:bg-blue-50/50 hover:border-blue-200 transition-all flex items-center gap-3">
              <Factory className="w-5 h-5 text-rose-600" />
              <div>
                <h4 className="font-semibold text-sm text-slate-800">Manufacturing & BOM</h4>
                <p className="text-xs text-slate-500">Work Orders & Recipes</p>
              </div>
            </Link>

            <Link href="/projects" className="p-4 rounded-lg border border-slate-100 bg-slate-50 hover:bg-blue-50/50 hover:border-blue-200 transition-all flex items-center gap-3">
              <FolderKanban className="w-5 h-5 text-cyan-600" />
              <div>
                <h4 className="font-semibold text-sm text-slate-800">Projects & Tasks</h4>
                <p className="text-xs text-slate-500">Cloud Migration Milestones</p>
              </div>
            </Link>

            <Link href="/audit" className="p-4 rounded-lg border border-slate-100 bg-slate-50 hover:bg-blue-50/50 hover:border-blue-200 transition-all flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-slate-600" />
              <div>
                <h4 className="font-semibold text-sm text-slate-800">Audit & Security</h4>
                <p className="text-xs text-slate-500">RBAC & Compliance Logs</p>
              </div>
            </Link>
          </div>
        </div>

        {/* System Activity & Health */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">Real-time System Stream</h3>
          <div className="space-y-3">
            <div className="flex gap-3 text-xs">
              <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 shrink-0"></div>
              <div>
                <p className="font-semibold text-slate-800">Invoice INV-2026-9011 Paid</p>
                <p className="text-slate-400">Customer: Acme Mega Corp ($18,700.00)</p>
              </div>
            </div>

            <div className="flex gap-3 text-xs">
              <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 shrink-0"></div>
              <div>
                <p className="font-semibold text-slate-800">Purchase Order PO-2026-0312 Issued</p>
                <p className="text-slate-400">Supplier: Intel Semiconductor ($52,000.00)</p>
              </div>
            </div>

            <div className="flex gap-3 text-xs">
              <div className="w-2 h-2 rounded-full bg-purple-500 mt-1.5 shrink-0"></div>
              <div>
                <p className="font-semibold text-slate-800">Work Order WO-2026-0012 In Progress</p>
                <p className="text-slate-400">Recipe: BOM-SERVER-R750 (10 Units)</p>
              </div>
            </div>

            <div className="flex gap-3 text-xs">
              <div className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 shrink-0"></div>
              <div>
                <p className="font-semibold text-slate-800">Payroll Processed for 2026-08</p>
                <p className="text-slate-400">5 Employee Salary Statements</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
