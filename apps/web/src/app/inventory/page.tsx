import { Boxes, PackagePlus, AlertTriangle } from 'lucide-react';

const products = [
  { sku: 'SKU-SERVER-R750', name: 'Rack Server PowerEdge R750 Enterprise', category: 'Enterprise Hardware', unitPrice: '$8,500.00', cost: '$5,200.00', stock: 45, reorder: 10 },
  { sku: 'SKU-SWITCH-100G', name: '100G Core Fiber Switch 48-Port', category: 'Enterprise Hardware', unitPrice: '$4,200.00', cost: '$2,400.00', stock: 80, reorder: 15 },
];

export default function InventoryPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Inventory & Warehouse Management</h2>
          <p className="text-sm text-slate-500">Stock Valuation, Product SKUs, Reorder Levels, and Warehouses.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2">
          <PackagePlus className="w-4 h-4" />
          <span>Add New Product SKU</span>
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50 font-bold text-sm text-slate-800">
          Product Catalog & Stock Quantity
        </div>
        <table className="w-full text-left text-sm text-slate-700">
          <thead className="bg-slate-100 text-xs font-semibold text-slate-500 uppercase tracking-wider">
            <tr>
              <th className="p-3 pl-4">SKU</th>
              <th className="p-3">Product Description</th>
              <th className="p-3">Category</th>
              <th className="p-3">Selling Price</th>
              <th className="p-3">In-Stock</th>
              <th className="p-3 pr-4">Stock Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {products.map((p) => (
              <tr key={p.sku} className="hover:bg-slate-50/80">
                <td className="p-3 pl-4 font-mono font-semibold text-blue-600">{p.sku}</td>
                <td className="p-3 font-semibold text-slate-900">{p.name}</td>
                <td className="p-3 text-slate-600">{p.category}</td>
                <td className="p-3 font-mono font-semibold">{p.unitPrice}</td>
                <td className="p-3 font-mono font-bold text-slate-800">{p.stock} Units</td>
                <td className="p-3 pr-4">
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">
                    HEALTHY STOCK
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
