import { ShoppingBag, FilePlus } from 'lucide-react';

const salesOrders = [
  { id: 'SO-2026-0042', customer: 'Acme Mega Corp', quote: 'QT-2026-0089', total: '$18,700.00', status: 'PROCESSING', date: '2026-08-29' },
];

export default function SalesPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Sales & Order Management</h2>
          <p className="text-sm text-slate-500">Sales Orders, Delivery Notes, and Quotation Conversions.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2">
          <ShoppingBag className="w-4 h-4" />
          <span>New Sales Order</span>
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50 font-bold text-sm text-slate-800">
          Sales Orders Directory
        </div>
        <table className="w-full text-left text-sm text-slate-700">
          <thead className="bg-slate-100 text-xs font-semibold text-slate-500 uppercase tracking-wider">
            <tr>
              <th className="p-3 pl-4">Order #</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Quotation Ref</th>
              <th className="p-3">Order Total</th>
              <th className="p-3 pr-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {salesOrders.map((so) => (
              <tr key={so.id} className="hover:bg-slate-50/80">
                <td className="p-3 pl-4 font-mono font-semibold text-blue-600">{so.id}</td>
                <td className="p-3 font-semibold text-slate-900">{so.customer}</td>
                <td className="p-3 text-slate-500 font-mono">{so.quote}</td>
                <td className="p-3 font-mono font-semibold">{so.total}</td>
                <td className="p-3 pr-4">
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-700">
                    {so.status}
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
