import { useState, useCallback, useMemo, useEffect } from 'react';
import { DashboardHeader } from './components/DashboardHeader';
import { SearchFilterBar } from './components/SearchFilterBar';
import { TaskCreationForm } from './components/TaskCreationForm';
import { KanbanBoard } from './components/KanbanBoard';
import { usePersistentStorage } from './hooks/usePersistentStorage';
import { generateUniqueTaskIdentifier } from './utils/taskUtilities';

const DEFAULT_INITIAL_TASKS = [
  {
    id: 'seed-task-1',
    title: '🚀 Setup Kanban project structure & Tailwind configurations',
    priority: 'low',
    status: 'done',
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
  },
  {
    id: 'seed-task-2',
    title: '🔄 Integrate @dnd-kit drag-and-drop mechanics',
    priority: 'high',
    status: 'inProgress',
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(), 
  },
  {
    id: 'seed-task-3',
    title: '✏️ Implement inline text editing on card double-click',
    priority: 'medium',
    status: 'todo',
    createdAt: new Date().toISOString(),
  },
];

export function App() {
  const [kanbanTasks, setKanbanTasks] = usePersistentStorage('prodesk-kanban-tasks', DEFAULT_INITIAL_TASKS);
  const [colorThemeMode, setColorThemeMode] = usePersistentStorage('prodesk-kanban-theme', 'light');
  const [searchQueryText, setSearchQueryText] = useState('');

  useEffect(() => {
    console.log("Current theme status:", colorThemeMode);
    if (colorThemeMode === 'dark') {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
    }
  }, [colorThemeMode]);

  const handleCreateNewTaskAction = useCallback(
    ({ title: newTaskTitle, priority: newTaskPriority }) => {
      const createdTaskItem = {
        id: generateUniqueTaskIdentifier(),
        title: newTaskTitle,
        priority: newTaskPriority,
        status: 'todo',
        createdAt: new Date().toISOString(),
      };
      setKanbanTasks((prevTasks) => [createdTaskItem, ...prevTasks]);
    },
    [setKanbanTasks]
  );

  const handleDeleteExistingTaskAction = useCallback(
    (targetTaskId) => {
      setKanbanTasks((prevTasks) => prevTasks.filter((taskItem) => taskItem.id !== targetTaskId));
    },
    [setKanbanTasks]
  );

  const handleUpdateTaskStatusAction = useCallback(
    (targetTaskId, updatedTaskStatus) => {
      setKanbanTasks((prevTasks) =>
        prevTasks.map((taskItem) =>
          taskItem.id === targetTaskId ? { ...taskItem, status: updatedTaskStatus } : taskItem
        )
      );
    },
    [setKanbanTasks]
  );

  const handleEditTaskTitleAction = useCallback(
    (targetTaskId, updatedTaskTitle) => {
      setKanbanTasks((prevTasks) =>
        prevTasks.map((taskItem) =>
          taskItem.id === targetTaskId ? { ...taskItem, title: updatedTaskTitle } : taskItem
        )
      );
    },
    [setKanbanTasks]
  );

  const taskActionHandlers = useMemo(
    () => ({
      onDelete: handleDeleteExistingTaskAction,
      onUpdateStatus: handleUpdateTaskStatusAction,
      onEditTitle: handleEditTaskTitleAction,
    }),
    [handleDeleteExistingTaskAction, handleUpdateTaskStatusAction, handleEditTaskTitleAction]
  );

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans flex flex-col antialiased transition-colors duration-300">
      <DashboardHeader 
        kanbanTasks={kanbanTasks} 
        colorThemeMode={colorThemeMode} 
        setColorThemeMode={setColorThemeMode} 
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex flex-col gap-6 sm:gap-8">
        <section 
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white dark:bg-slate-900 p-4 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl shadow-sm transition-colors duration-300"
          aria-label="Board controls"
        >
          <SearchFilterBar 
            searchQueryText={searchQueryText} 
            onSearchQueryChange={setSearchQueryText} 
          />
          
          <div className="w-full sm:w-auto min-w-[200px]">
            <TaskCreationForm onTaskCreationSubmit={handleCreateNewTaskAction} />
          </div>
        </section>

        <section aria-label="Kanban task grid">
          <KanbanBoard
            kanbanTasks={kanbanTasks}
            setKanbanTasks={setKanbanTasks}
            searchQueryText={searchQueryText}
            taskActionHandlers={taskActionHandlers}
          />
        </section>
      </main>

      <footer className="w-full py-4 text-center text-xs text-slate-400 dark:text-slate-550 font-medium border-t border-slate-200/50 dark:border-slate-800/40 bg-slate-50/50 dark:bg-slate-950/50 mt-auto transition-colors duration-300">
        <p>© 2026 ProDesk IT. Accessible, offline-first SaaS task management system.</p>
      </footer>
    </div>
  );
}

export default App;
