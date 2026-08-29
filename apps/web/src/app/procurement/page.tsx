import { Truck, ShoppingCart } from 'lucide-react';

const pos = [
  { id: 'PO-2026-0312', supplier: 'Intel Semiconductor Components Direct', date: '2026-08-29', total: '$52,000.00', status: 'ISSUED' },
];

export default function ProcurementPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Procurement & Purchasing</h2>
          <p className="text-sm text-slate-500">Supplier Directory, RFQs, Purchase Orders, and Goods Receipt Notes (GRN).</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2">
          <ShoppingCart className="w-4 h-4" />
          <span>Create Purchase Order</span>
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50 font-bold text-sm text-slate-800">
          Active Purchase Orders
        </div>
        <table className="w-full text-left text-sm text-slate-700">
          <thead className="bg-slate-100 text-xs font-semibold text-slate-500 uppercase tracking-wider">
            <tr>
              <th className="p-3 pl-4">PO #</th>
              <th className="p-3">Supplier Name</th>
              <th className="p-3">Order Date</th>
              <th className="p-3">Total Cost</th>
              <th className="p-3 pr-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {pos.map((p) => (
              <tr key={p.id} className="hover:bg-slate-50/80">
                <td className="p-3 pl-4 font-mono font-semibold text-blue-600">{p.id}</td>
                <td className="p-3 font-semibold text-slate-900">{p.supplier}</td>
                <td className="p-3 text-slate-500">{p.date}</td>
                <td className="p-3 font-mono font-semibold">{p.total}</td>
                <td className="p-3 pr-4">
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                    {p.status}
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
