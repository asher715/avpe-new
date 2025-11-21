import { Search, Plus, RefreshCw } from 'lucide-react';

interface ActionBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  showActiveOnly: boolean;
  onActiveFilterChange: (active: boolean) => void;
}

export function ActionBar({
  searchQuery,
  onSearchChange,
  showActiveOnly,
  onActiveFilterChange,
}: ActionBarProps) {
  return (
    <div className="flex items-center gap-4 px-4 py-3 bg-slate-50 border-y border-slate-200">
      <div className="flex items-center gap-2 flex-1">
        <div className="relative flex-1 max-w-md">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by customer or project name..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
          />
        </div>

        <label className="flex items-center gap-2 cursor-pointer px-3 py-2 bg-white border border-slate-200 rounded-lg">
          <input
            type="checkbox"
            checked={showActiveOnly}
            onChange={(e) => onActiveFilterChange(e.target.checked)}
            className="w-4 h-4 text-blue-500 border-slate-300 rounded focus:ring-blue-500"
          />
          <span className="text-sm text-slate-700">Active Only</span>
        </label>
      </div>

      <div className="flex items-center gap-2">
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 text-sm text-slate-700">
          <RefreshCw size={16} />
          Refresh
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm">
          <Plus size={16} />
          New Project
        </button>
      </div>
    </div>
  );
}
