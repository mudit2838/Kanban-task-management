import { memo } from 'react';
import { KanbanSquare, CheckCircle2, CircleDot, Sun, Moon } from 'lucide-react';

export const DashboardHeader = memo(function DashboardHeader({ kanbanTasks = [], colorThemeMode, setColorThemeMode }) {
  const totalTaskCount = kanbanTasks.length;
  const todoTaskCount = kanbanTasks.filter((taskItem) => taskItem.status === 'todo').length;
  const inProgressTaskCount = kanbanTasks.filter((taskItem) => taskItem.status === 'inProgress').length;
  const completedTaskCount = kanbanTasks.filter((taskItem) => taskItem.status === 'done').length;

  const completedTasksPercentage = totalTaskCount > 0 ? Math.round((completedTaskCount / totalTaskCount) * 100) : 0;

  return (
    <header className="w-full bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 sticky top-0 z-40 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        
        <div className="flex items-center gap-3">
          <div className="bg-brand-600 text-white p-2.5 rounded-xl shadow-lg shadow-brand-500/20 flex items-center justify-center">
            <KanbanSquare className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 tracking-tight flex items-center gap-2">
              ProDesk Kanban
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold bg-brand-5 text-brand-700 border border-brand-200 dark:bg-brand-950/40 dark:text-brand-400 dark:border-brand-900/30">
                SaaS v1.0
              </span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
              Manage your team workflows and tasks in real-time
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4 md:self-end">
          
          <button
            onClick={() => setColorThemeMode(colorThemeMode === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800/60 text-slate-500 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-white dark:hover:bg-slate-800 hover:shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
            title={`Switch to ${colorThemeMode === 'dark' ? 'light' : 'dark'} mode`}
            aria-label="Toggle theme"
          >
            {colorThemeMode === 'dark' ? (
              <Sun className="h-4.5 w-4.5 text-amber-400" />
            ) : (
              <Moon className="h-4.5 w-4.5 text-slate-500" />
            )}
          </button>

          <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800/60 rounded-lg px-3 py-1.5 shadow-sm text-xs sm:text-sm transition-colors duration-300">
            <span className="text-slate-500 dark:text-slate-400 font-semibold">Progress:</span>
            <div className="w-20 bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
              <div 
                className="bg-brand-600 h-full rounded-full transition-all duration-500 ease-out" 
                style={{ width: `${completedTasksPercentage}%` }}
              />
            </div>
            <span className="text-slate-900 dark:text-slate-100 font-bold">{completedTasksPercentage}%</span>
          </div>

          <div className="flex items-center gap-1 bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800/60 rounded-lg p-1 shadow-sm transition-colors duration-300">
            
            <div 
              className="px-2.5 py-1 rounded-md flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 transition-colors duration-200"
              title={`${todoTaskCount} tasks to do`}
            >
              <CircleDot className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
              <span className="hidden sm:inline">To Do:</span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">{todoTaskCount}</span>
            </div>

            <div 
              className="px-2.5 py-1 rounded-md flex items-center gap-1.5 text-xs font-medium text-amber-700 dark:text-amber-400 hover:bg-white dark:hover:bg-slate-800 transition-colors duration-200"
              title={`${inProgressTaskCount} tasks in progress`}
            >
              <CircleDot className="h-3.5 w-3.5 text-amber-500 animate-pulse" />
              <span className="hidden sm:inline">Active:</span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">{inProgressTaskCount}</span>
            </div>

            <div 
              className="px-2.5 py-1 rounded-md flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400 hover:bg-white dark:hover:bg-slate-800 transition-colors duration-200"
              title={`${completedTaskCount} tasks completed`}
            >
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              <span className="hidden sm:inline">Done:</span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">{completedTaskCount}</span>
            </div>

            <div 
              className="px-2.5 py-1 rounded-md flex items-center gap-1.5 text-xs font-semibold bg-brand-600 text-white shadow-sm"
              title={`Total tasks: ${totalTaskCount}`}
            >
              <span>Total:</span>
              <span>{totalTaskCount}</span>
            </div>

          </div>
        </div>

      </div>
    </header>
  );
});

export default DashboardHeader;
