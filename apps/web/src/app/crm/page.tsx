import { Briefcase, UserCheck, TrendingUp, Plus } from 'lucide-react';

const customers = [
  { code: 'CUST-1001', name: 'Acme Mega Corp', contact: 'procurement@acme.com', credit: '$250,000.00', status: 'ACTIVE' },
  { code: 'CUST-1002', name: 'Starlight Industries', contact: 'bids@starlight.io', credit: '$500,000.00', status: 'ACTIVE' },
];

const opportunities = [
  { title: 'Full Suite ERP Contract - Harvard Tech', lead: 'Robert Langdon', value: '$120,000.00', stage: 'PROPOSAL', probability: '75%' },
];

export default function CRMPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-900">CRM & Customer Relations</h2>
          <p className="text-sm text-slate-500">Lead Pipeline, Deal Stages, and Customer Credit Directory.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2">
          <Plus className="w-4 h-4" />
          <span>New Lead</span>
        </button>
      </div>

      {/* Active Pipeline Deals */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50 font-bold text-sm text-slate-800">
          Opportunity Pipeline & Deal Stages
        </div>
        <table className="w-full text-left text-sm text-slate-700">
          <thead className="bg-slate-100 text-xs font-semibold text-slate-500 uppercase tracking-wider">
            <tr>
              <th className="p-3 pl-4">Deal Title</th>
              <th className="p-3">Primary Contact</th>
              <th className="p-3">Est. Value</th>
              <th className="p-3">Stage</th>
              <th className="p-3 pr-4">Probability</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {opportunities.map((opp) => (
              <tr key={opp.title} className="hover:bg-slate-50/80">
                <td className="p-3 pl-4 font-semibold text-slate-900">{opp.title}</td>
                <td className="p-3 text-slate-600">{opp.lead}</td>
                <td className="p-3 font-mono font-semibold text-emerald-600">{opp.value}</td>
                <td className="p-3">
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-700">
                    {opp.stage}
                  </span>
                </td>
                <td className="p-3 pr-4 font-semibold text-slate-700">{opp.probability}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Customers Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50 font-bold text-sm text-slate-800">
          Customer Directory
        </div>
        <table className="w-full text-left text-sm text-slate-700">
          <thead className="bg-slate-100 text-xs font-semibold text-slate-500 uppercase tracking-wider">
            <tr>
              <th className="p-3 pl-4">Code</th>
              <th className="p-3">Customer Name</th>
              <th className="p-3">Contact Email</th>
              <th className="p-3">Credit Limit</th>
              <th className="p-3 pr-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {customers.map((c) => (
              <tr key={c.code} className="hover:bg-slate-50/80">
                <td className="p-3 pl-4 font-mono font-semibold text-blue-600">{c.code}</td>
                <td className="p-3 font-semibold text-slate-900">{c.name}</td>
                <td className="p-3 text-slate-500">{c.contact}</td>
                <td className="p-3 font-mono font-semibold">{c.credit}</td>
                <td className="p-3 pr-4">
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">
                    {c.status}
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
