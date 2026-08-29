import { FolderKanban, CheckSquare } from 'lucide-react';

const projects = [
  { code: 'PRJ-2026-CLOUD', name: 'Next-Gen Cloud Datacenter Migration', budget: '$350,000.00', status: 'IN_PROGRESS', tasks: 1 },
];

export default function ProjectsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Projects & Task Management</h2>
          <p className="text-sm text-slate-500">Project Budgets, Timesheets, Milestones, and Task Assignments.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2">
          <FolderKanban className="w-4 h-4" />
          <span>New Enterprise Project</span>
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50 font-bold text-sm text-slate-800">
          Active Projects
        </div>
        <table className="w-full text-left text-sm text-slate-700">
          <thead className="bg-slate-100 text-xs font-semibold text-slate-500 uppercase tracking-wider">
            <tr>
              <th className="p-3 pl-4">Project Code</th>
              <th className="p-3">Project Title</th>
              <th className="p-3">Budget</th>
              <th className="p-3">Tasks</th>
              <th className="p-3 pr-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {projects.map((p) => (
              <tr key={p.code} className="hover:bg-slate-50/80">
                <td className="p-3 pl-4 font-mono font-semibold text-blue-600">{p.code}</td>
                <td className="p-3 font-semibold text-slate-900">{p.name}</td>
                <td className="p-3 font-mono font-semibold">{p.budget}</td>
                <td className="p-3 text-slate-500">{p.tasks} Active Task</td>
                <td className="p-3 pr-4">
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-cyan-100 text-cyan-700">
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
