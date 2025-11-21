import { Map, Mail, Folder, Clock, Plus } from 'lucide-react';
import type { Project } from '../types';

interface DetailViewProps {
  project: Project;
  onUpdate: (updates: Partial<Project>) => void;
}

const StatusBadge = ({ state }: { state: Project['state'] }) => {
  const colors = {
    'Ready for Work': 'bg-green-100 text-green-800',
    'In Progress': 'bg-blue-100 text-blue-800',
    'Done': 'bg-slate-100 text-slate-600',
    'Blocked': 'bg-red-100 text-red-800'
  };
  return (
    <span className={`px-3 py-1 rounded-full text-sm font-medium ${colors[state]}`}>
      {state}
    </span>
  );
};

export function DetailView({ project, onUpdate }: DetailViewProps) {
  return (
    <div className="h-full overflow-auto p-4 bg-white">
      <div className="grid grid-cols-3 gap-4 h-full">
        {/* Column 1: Identity & Location */}
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">Identity</h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-500">Project Number</label>
                <input
                  type="text"
                  value={project.projectNumber}
                  onChange={(e) => onUpdate({ projectNumber: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-slate-500">Project Name</label>
                <input
                  type="text"
                  value={project.projectName}
                  onChange={(e) => onUpdate({ projectName: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-slate-500">Customer</label>
                <input
                  type="text"
                  value={project.customerName}
                  onChange={(e) => onUpdate({ customerName: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs text-slate-500">Start Date</label>
                  <input
                    type="date"
                    value={project.startDate}
                    onChange={(e) => onUpdate({ startDate: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-500">End Date</label>
                  <input
                    type="date"
                    value={project.endDate || ''}
                    onChange={(e) => onUpdate({ endDate: e.target.value || undefined })}
                    className="w-full px-3 py-2 border border-slate-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Location</h3>
              <div className="flex gap-1">
                <button className="p-1.5 hover:bg-slate-100 rounded" title="Open Map">
                  <Map size={16} className="text-slate-500" />
                </button>
                <button className="p-1.5 hover:bg-slate-100 rounded" title="Send Email">
                  <Mail size={16} className="text-slate-500" />
                </button>
                <button className="p-1.5 hover:bg-slate-100 rounded" title="Open Folder">
                  <Folder size={16} className="text-slate-500" />
                </button>
              </div>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-500">Address</label>
                <input
                  type="text"
                  value={project.address}
                  onChange={(e) => onUpdate({ address: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-slate-500">City</label>
                <input
                  type="text"
                  value={project.city}
                  onChange={(e) => onUpdate({ city: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-slate-500">AHJ</label>
                <input
                  type="text"
                  value={project.ahj}
                  onChange={(e) => onUpdate({ ahj: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-slate-500">Water Agency</label>
                <input
                  type="text"
                  value={project.waterAgency}
                  onChange={(e) => onUpdate({ waterAgency: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Column 2: Technical & Specs */}
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">Files Checklist</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { key: 'hasArch', label: 'Architectural' },
                { key: 'hasStruct', label: 'Structural' },
                { key: 'hasElec', label: 'Electrical' },
                { key: 'hasMech', label: 'Mechanical' },
              ].map(({ key, label }) => (
                <label key={key} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={project[key as keyof Project] as boolean}
                    onChange={(e) => onUpdate({ [key]: e.target.checked })}
                    className="w-4 h-4 text-blue-500 border-slate-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-slate-700">{label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">Specifications</h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-500">NFPA Standard</label>
                <select
                  value={project.nfpaStandard}
                  onChange={(e) => onUpdate({ nfpaStandard: e.target.value as Project['nfpaStandard'] })}
                  className="w-full px-3 py-2 border border-slate-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                >
                  <option value="13">NFPA 13</option>
                  <option value="13D">NFPA 13D</option>
                  <option value="13R">NFPA 13R</option>
                  <option value="14">NFPA 14</option>
                  <option value="20">NFPA 20</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-500">Project Type</label>
                <select
                  value={project.projectType}
                  onChange={(e) => onUpdate({ projectType: e.target.value as Project['projectType'] })}
                  className="w-full px-3 py-2 border border-slate-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                >
                  <option value="House">House</option>
                  <option value="Commercial">Commercial</option>
                  <option value="Industrial">Industrial</option>
                  <option value="Multi-Family">Multi-Family</option>
                  <option value="Retail">Retail</option>
                </select>
              </div>
              <label className="flex items-center gap-2 cursor-pointer pt-2">
                <input
                  type="checkbox"
                  checked={project.isTI}
                  onChange={(e) => onUpdate({ isTI: e.target.checked })}
                  className="w-4 h-4 text-blue-500 border-slate-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-slate-700">Tenant Improvement (TI)</span>
              </label>
            </div>
          </div>
        </div>

        {/* Column 3: Workflow & Notes */}
        <div className="space-y-4 flex flex-col">
          <div className="bg-white border border-slate-200 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">Status</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">Current State</span>
                <StatusBadge state={project.state} />
              </div>
              <select
                value={project.state}
                onChange={(e) => onUpdate({ state: e.target.value as Project['state'], stateChangedDate: new Date().toISOString().split('T')[0] })}
                className="w-full px-3 py-2 border border-slate-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              >
                <option value="Ready for Work">Ready for Work</option>
                <option value="In Progress">In Progress</option>
                <option value="Done">Done</option>
                <option value="Blocked">Blocked</option>
              </select>
              <div className="flex items-center gap-4 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={project.isActive}
                    onChange={(e) => onUpdate({ isActive: e.target.checked })}
                    className="w-4 h-4 text-blue-500 border-slate-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-slate-700">Active</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={project.isDelivered}
                    onChange={(e) => onUpdate({ isDelivered: e.target.checked })}
                    className="w-4 h-4 text-blue-500 border-slate-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-slate-700">Delivered</span>
                </label>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Clock size={16} className="text-slate-500" />
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Time Tracker</h3>
            </div>
            <div className="text-2xl font-semibold text-slate-800">{project.totalHours} hours</div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-4 flex-1 flex flex-col min-h-0">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">Notes</h3>
            <div className="flex-1 overflow-auto space-y-2 mb-3 min-h-0">
              {project.notes.map((note) => (
                <div key={note.id} className="bg-slate-50 rounded p-2 text-sm">
                  <div className="text-slate-800">{note.content}</div>
                  <div className="text-xs text-slate-400 mt-1">
                    {note.author} - {note.timestamp}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Add a note..."
                className="flex-1 px-3 py-2 border border-slate-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
              <button className="px-3 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
                <Plus size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
