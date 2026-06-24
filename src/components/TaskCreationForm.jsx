import { useState, useRef, useEffect, memo } from 'react';
import { Plus, X, AlertCircle } from 'lucide-react';

export const TaskCreationForm = memo(function TaskCreationForm({ onTaskCreationSubmit }) {
  const [isModalDialogOpen, setIsModalDialogOpen] = useState(false);
  const [taskTitleInputValue, setTaskTitleInputValue] = useState('');
  const [taskPrioritySelectedValue, setTaskPrioritySelectedValue] = useState('medium');
  const [validationErrorMessage, setValidationErrorMessage] = useState('');
  const taskTitleInputRef = useRef(null);

  useEffect(() => {
    if (isModalDialogOpen) {
      taskTitleInputRef.current?.focus();
    }
  }, [isModalDialogOpen]);

  const handleTaskFormSubmit = (event) => {
    event.preventDefault();
    
    const cleanTitle = taskTitleInputValue.trim();
    if (!cleanTitle) {
      setValidationErrorMessage('Task title cannot be empty.');
      taskTitleInputRef.current?.focus();
      return;
    }

    onTaskCreationSubmit({
      title: cleanTitle,
      priority: taskPrioritySelectedValue,
    });


    setTaskTitleInputValue('');
    setTaskPrioritySelectedValue('medium');
    setValidationErrorMessage('');
    setIsModalDialogOpen(false);
  };

  const handleCancelButtonClick = () => {
    setTaskTitleInputValue('');
    setTaskPrioritySelectedValue('medium');
    setValidationErrorMessage('');
    setIsModalDialogOpen(false);
  };

  useEffect(() => {
    const handleModalKeyDown = (event) => {
      if (event.key === 'Escape' && isModalDialogOpen) {
        handleCancelButtonClick();
      }
    };
    window.addEventListener('keydown', handleModalKeyDown);
    return () => window.removeEventListener('keydown', handleModalKeyDown);
  }, [isModalDialogOpen]);

  return (
    <>
      <button
        onClick={() => setIsModalDialogOpen(true)}
        className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:text-brand-600 dark:hover:text-brand-400 font-semibold border border-slate-200/80 dark:border-slate-800/80 rounded-xl shadow-sm hover:shadow transition-all duration-300 group hover:border-brand-300 dark:hover:border-brand-500"
        aria-label="Add new task"
      >
        <div className="bg-slate-100 dark:bg-slate-850 group-hover:bg-brand-50 dark:group-hover:bg-brand-900/40 text-slate-500 dark:text-slate-400 group-hover:text-brand-600 dark:group-hover:text-brand-400 p-1.5 rounded-lg transition-colors duration-200">
          <Plus className="h-4 w-4" />
        </div>
        <span>New Task</span>
      </button>

      {isModalDialogOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">

          <div 
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300"
            onClick={handleCancelButtonClick}
          />
          

          <div className="relative w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-2xl shadow-2xl p-5 sm:p-6 transition-all duration-300 animate-in fade-in slide-in-from-top-4 z-10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">Create New Task</h3>
              <button
                type="button"
                onClick={handleCancelButtonClick}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-655 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors duration-200"
                aria-label="Cancel task creation"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleTaskFormSubmit} className="space-y-4">

              <div>
                <label htmlFor="task-title" className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                   Task Name
                </label>
                <input
                  id="task-title"
                  ref={taskTitleInputRef}
                  type="text"
                  placeholder="What needs to be done?"
                  value={taskTitleInputValue}
                  onChange={(e) => {
                    setTaskTitleInputValue(e.target.value);
                    if (validationErrorMessage) setValidationErrorMessage('');
                  }}
                  className={`block w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-slate-950 border rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:bg-white dark:focus:bg-slate-955 transition-all duration-200 ${
                    validationErrorMessage 
                      ? 'border-rose-400 focus:ring-rose-500/20 focus:border-rose-500' 
                      : 'border-slate-200 dark:border-slate-800 focus:ring-brand-500/20 focus:border-brand-500 dark:focus:border-brand-500'
                  }`}
                  aria-invalid={!!validationErrorMessage}
                  aria-describedby={validationErrorMessage ? "task-title-error" : undefined}
                />
                {validationErrorMessage && (
                  <p id="task-title-error" className="mt-2 text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{validationErrorMessage}</span>
                  </p>
                )}
              </div>


              <div>
                <label htmlFor="task-priority" className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                  Priority Level
                </label>
                <div className="relative">
                  <select
                    id="task-priority"
                    value={taskPrioritySelectedValue}
                    onChange={(e) => setTaskPrioritySelectedValue(e.target.value)}
                    className="block w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-slate-955 border border-slate-200/80 dark:border-slate-800/80 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 dark:focus:border-brand-500 focus:bg-white dark:focus:bg-slate-955 transition-all duration-200 appearance-none cursor-pointer font-medium"
                  >
                    <option value="low" className="dark:bg-slate-900">🟢 Low Priority</option>
                    <option value="medium" className="dark:bg-slate-900">🟡 Medium Priority</option>
                    <option value="high" className="dark:bg-slate-900">🔴 High Priority</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-slate-400 dark:text-slate-500">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                      <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                    </svg>
                  </div>
                </div>
              </div>


              <div className="flex justify-end items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleCancelButtonClick}
                  className="px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-slate-300 dark:focus:ring-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 rounded-lg shadow-sm hover:shadow transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                >
                  Create Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
});

export default TaskCreationForm;
