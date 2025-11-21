import { useState, useMemo } from 'react';
import type { Project } from './types';
import { mockProjects } from './data/mockProjects';
import { DetailView } from './components/DetailView';
import { ActionBar } from './components/ActionBar';
import { DataGrid } from './components/DataGrid';

function App() {
  const [projects, setProjects] = useState<Project[]>(mockProjects);
  const [selectedProject, setSelectedProject] = useState<Project | null>(projects[0] || null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showActiveOnly, setShowActiveOnly] = useState(false);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        searchQuery === '' ||
        project.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.projectName.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesActive = !showActiveOnly || project.isActive;

      return matchesSearch && matchesActive;
    });
  }, [projects, searchQuery, showActiveOnly]);

  const handleProjectUpdate = (updates: Partial<Project>) => {
    if (!selectedProject) return;

    const updatedProject = { ...selectedProject, ...updates };
    setSelectedProject(updatedProject);
    setProjects((prev) =>
      prev.map((p) => (p.id === updatedProject.id ? updatedProject : p))
    );
  };

  const handleProjectSelect = (project: Project) => {
    setSelectedProject(project);
  };

  return (
    <div className="h-screen flex flex-col bg-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-4 py-3">
        <h1 className="text-lg font-semibold text-slate-800">Project Management</h1>
        <p className="text-sm text-slate-500">Fire Protection Engineering</p>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-0">
        {/* Top Pane - Detail View (55% height) */}
        <div className="h-[55%] border-b border-slate-200">
          {selectedProject ? (
            <DetailView project={selectedProject} onUpdate={handleProjectUpdate} />
          ) : (
            <div className="h-full flex items-center justify-center text-slate-500">
              Select a project to view details
            </div>
          )}
        </div>

        {/* Middle Bar - Action Bar */}
        <ActionBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          showActiveOnly={showActiveOnly}
          onActiveFilterChange={setShowActiveOnly}
        />

        {/* Bottom Pane - Data Grid (remaining height) */}
        <DataGrid
          projects={filteredProjects}
          selectedId={selectedProject?.id || null}
          onSelect={handleProjectSelect}
        />
      </div>
    </div>
  );
}

export default App;
