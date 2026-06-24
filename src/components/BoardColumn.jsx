import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CircleDot, Activity, CheckCircle2, Inbox } from 'lucide-react';
import { TaskCardItem } from './TaskCardItem';

export function BoardColumn({ columnCategoryId, columnDisplayName, columnTaskItems = [], taskActionHandlers }) {
  const { setNodeRef: setDroppableContainerRef, isOver: isTaskHoveringOverColumn } = useDroppable({
    id: columnCategoryId,
  });

  const columnTaskIdentificationKeys = React.useMemo(() => columnTaskItems.map((taskItem) => taskItem.id), [columnTaskItems]);

  const columnHeaderVisualThemes = {
    todo: {
      dotBg: 'bg-slate-400',
      text: 'text-slate-800 dark:text-slate-200',
      icon: <CircleDot className="h-4 w-4 text-slate-500 dark:text-slate-400" />,
      border: 'border-t-2 border-t-slate-400',
      columnBg: 'bg-slate-50/50 dark:bg-slate-900/20',
    },
    inProgress: {
      dotBg: 'bg-brand-500',
      text: 'text-slate-850 dark:text-slate-200',
      icon: <Activity className="h-4 w-4 text-brand-500 dark:text-brand-400" />,
      border: 'border-t-2 border-t-brand-500',
      columnBg: 'bg-brand-50/10 dark:bg-brand-950/5',
    },
    done: {
      dotBg: 'bg-emerald-500',
      text: 'text-slate-850 dark:text-slate-200',
      icon: <CheckCircle2 className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />,
      border: 'border-t-2 border-t-emerald-500',
      columnBg: 'bg-emerald-50/10 dark:bg-emerald-950/5',
    },
  };

  const selectedColumnVisualTheme = columnHeaderVisualThemes[columnCategoryId] || columnHeaderVisualThemes.todo;

  return (
    <div 
      className={`flex flex-col flex-1 min-w-[280px] max-w-full lg:max-w-none bg-slate-50 dark:bg-slate-900/30 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-4 shadow-sm h-[calc(100vh-220px)] min-h-[400px] transition-all duration-300 ${
        isTaskHoveringOverColumn ? 'ring-2 ring-brand-500/20 dark:ring-brand-500/10 bg-brand-50/5 dark:bg-brand-900/5' : ''
      }`}
    >
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          {selectedColumnVisualTheme.icon}
          <h2 className="text-sm font-bold text-slate-800 dark:text-slate-200 tracking-wide uppercase">
            {columnDisplayName}
          </h2>
        </div>
        
        <span 
          className="inline-flex items-center justify-center h-5 px-2 rounded-full text-xs font-bold bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800"
          aria-label={`${columnTaskItems.length} tasks in ${columnDisplayName}`}
        >
          {columnTaskItems.length}
        </span>
      </div>

      <div
        ref={setDroppableContainerRef}
        className="flex-1 overflow-y-auto pr-1 -mr-2 space-y-3 custom-scrollbar"
        aria-label={`${columnDisplayName} column list`}
      >
        <SortableContext items={columnTaskIdentificationKeys} strategy={verticalListSortingStrategy}>
          {columnTaskItems.length > 0 ? (
            columnTaskItems.map((taskItem) => (
              <TaskCardItem
                key={taskItem.id}
                kanbanTaskItem={taskItem}
                taskActionHandlers={taskActionHandlers}
              />
            ))
          ) : (
            <div 
              className={`flex flex-col items-center justify-center py-10 px-4 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl text-center transition-all duration-300 ${
                isTaskHoveringOverColumn ? 'border-brand-300 dark:border-brand-500 bg-brand-50/15 dark:bg-brand-950/10 scale-[0.98]' : 'bg-white dark:bg-slate-900/10'
              }`}
              style={{ minHeight: '140px' }}
            >
              <div className="bg-slate-50 dark:bg-slate-850 p-2.5 rounded-lg text-slate-400 dark:text-slate-550 mb-2.5">
                <Inbox className="h-5 w-5" />
              </div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">No tasks in this stage</p>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">Drag tasks here or click "New Task"</p>
            </div>
          )}
        </SortableContext>
      </div>
    </div>
  );
}

export default BoardColumn;
