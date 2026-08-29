import { Users, UserPlus, CheckCircle2, Clock } from 'lucide-react';

const employees = [
  { code: 'EMP-001', name: 'Marcus Brody', dept: 'Engineering & Tech', title: 'VP of Engineering', salary: '$15,000 / mo', status: 'ACTIVE' },
  { code: 'EMP-002', name: 'Sophia Chen', dept: 'Engineering & Tech', title: 'Senior Software Architect', salary: '$12,083 / mo', status: 'ACTIVE' },
  { code: 'EMP-003', name: 'David Miller', dept: 'Sales & Marketing', title: 'Global Sales Director', salary: '$11,250 / mo', status: 'ACTIVE' },
  { code: 'EMP-004', name: 'Emily Watson', dept: 'Human Resources', title: 'Head of Human Capital', salary: '$9,583 / mo', status: 'ACTIVE' },
  { code: 'EMP-005', name: 'Carlos Mendoza', dept: 'Operations', title: 'Supply Chain Manager', salary: '$9,166 / mo', status: 'ACTIVE' },
];

export default function HRMSPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Human Resources & Payroll (HRMS)</h2>
          <p className="text-sm text-slate-500">Employee Directory, Department Structures, Attendance & Monthly Payroll.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2">
          <UserPlus className="w-4 h-4" />
          <span>Add New Employee</span>
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50 font-bold text-sm text-slate-800">
          Enterprise Employee Roster
        </div>
        <table className="w-full text-left text-sm text-slate-700">
          <thead className="bg-slate-100 text-xs font-semibold text-slate-500 uppercase tracking-wider">
            <tr>
              <th className="p-3 pl-4">Code</th>
              <th className="p-3">Employee Name</th>
              <th className="p-3">Department</th>
              <th className="p-3">Designation</th>
              <th className="p-3">Monthly Base</th>
              <th className="p-3 pr-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {employees.map((emp) => (
              <tr key={emp.code} className="hover:bg-slate-50/80">
                <td className="p-3 pl-4 font-mono font-semibold text-blue-600">{emp.code}</td>
                <td className="p-3 font-semibold text-slate-900">{emp.name}</td>
                <td className="p-3 text-slate-600">{emp.dept}</td>
                <td className="p-3 text-slate-500">{emp.title}</td>
                <td className="p-3 font-mono font-semibold">{emp.salary}</td>
                <td className="p-3 pr-4">
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700 flex items-center gap-1 w-max">
                    <CheckCircle2 className="w-3 h-3" />
                    {emp.status}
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
