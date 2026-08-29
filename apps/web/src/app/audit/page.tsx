import { ShieldCheck, Lock, Activity } from 'lucide-react';

const auditLogs = [
  { id: 'LOG-1001', user: 'Alexander Vance', action: 'SYSTEM_INITIALIZATION', entity: 'Company', date: '2026-08-29 10:43' },
];

export default function AuditPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Security & Audit Logs</h2>
          <p className="text-sm text-slate-500">Immutable Audit Trail, Access Logs, and Security Control Matrix.</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50 font-bold text-sm text-slate-800">
          System Security & Audit Trail
        </div>
        <table className="w-full text-left text-sm text-slate-700">
          <thead className="bg-slate-100 text-xs font-semibold text-slate-500 uppercase tracking-wider">
            <tr>
              <th className="p-3 pl-4">Log ID</th>
              <th className="p-3">User</th>
              <th className="p-3">Action Performed</th>
              <th className="p-3">Target Entity</th>
              <th className="p-3 pr-4">Timestamp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {auditLogs.map((log) => (
              <tr key={log.id} className="hover:bg-slate-50/80">
                <td className="p-3 pl-4 font-mono font-semibold text-slate-600">{log.id}</td>
                <td className="p-3 font-semibold text-slate-900">{log.user}</td>
                <td className="p-3">
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                    {log.action}
                  </span>
                </td>
                <td className="p-3 text-slate-600">{log.entity}</td>
                <td className="p-3 pr-4 font-mono text-xs text-slate-400">{log.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
