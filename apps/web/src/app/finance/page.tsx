import { DollarSign, FileText, PlusCircle, CheckCircle } from 'lucide-react';

const sampleAccounts = [
  { code: '1010', name: 'Cash and Cash Equivalents', type: 'ASSET', balance: '$500,000.00' },
  { code: '1020', name: 'Accounts Receivable', type: 'ASSET', balance: '$18,700.00' },
  { code: '1030', name: 'Inventory Asset', type: 'ASSET', balance: '$424,000.00' },
  { code: '2010', name: 'Accounts Payable', type: 'LIABILITY', balance: '$52,000.00' },
  { code: '4010', name: 'Sales Revenue', type: 'REVENUE', balance: '$18,700.00' },
];

const sampleInvoices = [
  { id: 'INV-2026-9011', customer: 'Acme Mega Corp', date: '2026-08-29', amount: '$18,700.00', status: 'PAID' },
  { id: 'INV-2026-9012', customer: 'Starlight Industries', date: '2026-08-28', amount: '$42,500.00', status: 'UNPAID' },
];

export default function FinancePage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Finance & General Ledger</h2>
          <p className="text-sm text-slate-500">Manage Chart of Accounts, Journal Entries, Invoices, and Payments.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2">
          <PlusCircle className="w-4 h-4" />
          <span>New Journal Entry</span>
        </button>
      </div>

      {/* Chart of Accounts Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50 font-bold text-sm text-slate-800 flex items-center justify-between">
          <span>General Ledger Chart of Accounts</span>
          <span className="text-xs text-slate-400 font-normal">5 Core Active Accounts</span>
        </div>
        <table className="w-full text-left text-sm text-slate-700">
          <thead className="bg-slate-100 text-xs font-semibold text-slate-500 uppercase tracking-wider">
            <tr>
              <th className="p-3 pl-4">Account Code</th>
              <th className="p-3">Account Name</th>
              <th className="p-3">Type</th>
              <th className="p-3 text-right pr-4">Balance</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {sampleAccounts.map((acc) => (
              <tr key={acc.code} className="hover:bg-slate-50/80">
                <td className="p-3 pl-4 font-mono font-semibold text-blue-600">{acc.code}</td>
                <td className="p-3 font-medium">{acc.name}</td>
                <td className="p-3">
                  <span className="px-2 py-0.5 rounded text-xs font-semibold bg-slate-100 text-slate-700">
                    {acc.type}
                  </span>
                </td>
                <td className="p-3 text-right pr-4 font-mono font-semibold">{acc.balance}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Invoices List */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50 font-bold text-sm text-slate-800 flex items-center justify-between">
          <span>Recent Enterprise Invoices</span>
          <button className="text-xs text-blue-600 font-semibold hover:underline">View All Invoices</button>
        </div>
        <table className="w-full text-left text-sm text-slate-700">
          <thead className="bg-slate-100 text-xs font-semibold text-slate-500 uppercase tracking-wider">
            <tr>
              <th className="p-3 pl-4">Invoice #</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Issue Date</th>
              <th className="p-3">Amount</th>
              <th className="p-3 pr-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {sampleInvoices.map((inv) => (
              <tr key={inv.id} className="hover:bg-slate-50/80">
                <td className="p-3 pl-4 font-mono font-semibold text-slate-900">{inv.id}</td>
                <td className="p-3 font-medium">{inv.customer}</td>
                <td className="p-3 text-slate-500">{inv.date}</td>
                <td className="p-3 font-mono font-semibold">{inv.amount}</td>
                <td className="p-3 pr-4">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                      inv.status === 'PAID' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                    }`}
                  >
                    {inv.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
