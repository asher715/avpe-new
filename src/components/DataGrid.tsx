import type { Project } from '../types';

interface DataGridProps {
  projects: Project[];
  selectedId: string | null;
  onSelect: (project: Project) => void;
}

const StatusBadge = ({ state }: { state: Project['state'] }) => {
  const colors = {
    'Ready for Work': 'bg-green-100 text-green-700',
    'In Progress': 'bg-blue-100 text-blue-700',
    'Done': 'bg-slate-100 text-slate-600',
    'Blocked': 'bg-red-100 text-red-700'
  };
  return (
    <span className={`px-2 py-0.5 rounded text-xs font-medium ${colors[state]}`}>
      {state}
    </span>
  );
};

export function DataGrid({ projects, selectedId, onSelect }: DataGridProps) {
  return (
    <div className="flex-1 overflow-auto bg-white">
      <table className="w-full text-sm">
        <thead className="sticky top-0 bg-slate-50 border-b border-slate-200">
          <tr>
            <th className="text-left px-4 py-3 font-semibold text-slate-600">No</th>
            <th className="text-left px-4 py-3 font-semibold text-slate-600">Start Date</th>
            <th className="text-left px-4 py-3 font-semibold text-slate-600">Customer</th>
            <th className="text-left px-4 py-3 font-semibold text-slate-600">Project Name</th>
            <th className="text-left px-4 py-3 font-semibold text-slate-600">City</th>
            <th className="text-left px-4 py-3 font-semibold text-slate-600">State</th>
            <th className="text-center px-4 py-3 font-semibold text-slate-600">Active</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((project) => (
            <tr
              key={project.id}
              onClick={() => onSelect(project)}
              className={`cursor-pointer border-b border-slate-100 hover:bg-blue-50 transition-colors ${
                selectedId === project.id ? 'bg-blue-100' : ''
              }`}
            >
              <td className="px-4 py-2.5 font-mono text-slate-700">{project.projectNumber}</td>
              <td className="px-4 py-2.5 text-slate-600">{project.startDate}</td>
              <td className="px-4 py-2.5 text-slate-800">{project.customerName}</td>
              <td className="px-4 py-2.5 text-slate-800 font-medium">{project.projectName}</td>
              <td className="px-4 py-2.5 text-slate-600">{project.city}</td>
              <td className="px-4 py-2.5">
                <StatusBadge state={project.state} />
              </td>
              <td className="px-4 py-2.5 text-center">
                {project.isActive ? (
                  <span className="inline-block w-2 h-2 bg-green-500 rounded-full" />
                ) : (
                  <span className="inline-block w-2 h-2 bg-slate-300 rounded-full" />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {projects.length === 0 && (
        <div className="text-center py-12 text-slate-500">
          No projects found matching your criteria.
        </div>
      )}
    </div>
  );
}
