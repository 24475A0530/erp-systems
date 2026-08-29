import { Factory, Cog } from 'lucide-react';

const workOrders = [
  { id: 'WO-2026-0012', bom: 'Standard PowerEdge R750 Recipe', qty: 10, status: 'IN_PROGRESS', date: '2026-08-29' },
];

export default function ManufacturingPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Manufacturing & Production (BOM)</h2>
          <p className="text-sm text-slate-500">Bill of Materials (BOM), Work Centers, and Production Work Orders.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2">
          <Factory className="w-4 h-4" />
          <span>New Work Order</span>
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50 font-bold text-sm text-slate-800">
          Production Work Orders
        </div>
        <table className="w-full text-left text-sm text-slate-700">
          <thead className="bg-slate-100 text-xs font-semibold text-slate-500 uppercase tracking-wider">
            <tr>
              <th className="p-3 pl-4">Work Order #</th>
              <th className="p-3">BOM Recipe Name</th>
              <th className="p-3">Planned Qty</th>
              <th className="p-3">Start Date</th>
              <th className="p-3 pr-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {workOrders.map((wo) => (
              <tr key={wo.id} className="hover:bg-slate-50/80">
                <td className="p-3 pl-4 font-mono font-semibold text-blue-600">{wo.id}</td>
                <td className="p-3 font-semibold text-slate-900">{wo.bom}</td>
                <td className="p-3 font-mono font-semibold">{wo.qty} Units</td>
                <td className="p-3 text-slate-500">{wo.date}</td>
                <td className="p-3 pr-4">
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-700">
                    {wo.status}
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
