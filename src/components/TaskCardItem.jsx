import React, { useState, useRef, useEffect } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Trash2, Calendar } from 'lucide-react';
import { retrievePriorityVisualTheme, formatDateTimeForDisplay } from '../utils/taskUtilities';

export const TaskCardItem = React.memo(function TaskCardItem({
  kanbanTaskItem,
  taskActionHandlers, 
  isDragOverlayElement = false,
}) {
  const { id: taskId, title: taskTitle, priority: taskPriority, status: taskStatus, createdAt: taskCreationTimestamp } = kanbanTaskItem;
  const { onDelete: onDeleteTaskAction, onEditTitle: onEditTaskTitleAction } = taskActionHandlers;

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: taskId,
    disabled: isDragOverlayElement, 
  });

  const [isTitleEditingActive, setIsTitleEditingActive] = useState(false);
  const [editedTaskTitleValue, setEditedTaskTitleValue] = useState(taskTitle);
  const editTitleInputRef = useRef(null);

  useEffect(() => {
    if (isTitleEditingActive) {
      editTitleInputRef.current?.focus();
      editTitleInputRef.current?.select();
    }
  }, [isTitleEditingActive]);

  useEffect(() => {
    setEditedTaskTitleValue(taskTitle);
  }, [taskTitle]);

  const handleSaveEditedTitleClick = () => {
    const cleanTitle = editedTaskTitleValue.trim();
    if (cleanTitle && cleanTitle !== taskTitle) {
      onEditTaskTitleAction(taskId, cleanTitle);
    } else {
      setEditedTaskTitleValue(taskTitle); 
    }
    setIsTitleEditingActive(false);
  };

  const handleEditInputKeyDown = (event) => {
    if (event.key === 'Enter') {
      handleSaveEditedTitleClick();
    } else if (event.key === 'Escape') {
      setEditedTaskTitleValue(taskTitle);
      setIsTitleEditingActive(false);
    }
  };

  const handleDeleteButtonClick = (event) => {
    event.stopPropagation();
    onDeleteTaskAction(taskId);
  };

  const taskPriorityVisualStyles = retrievePriorityVisualTheme(taskPriority);

  const dragTransformStyles = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const taskCardClassNameStyles = `
    group relative bg-white dark:bg-slate-900 border rounded-xl p-3 sm:p-4
    flex items-start gap-2.5 shadow-sm hover:shadow-card-hover
    transition-all duration-200 select-none
    ${taskPriorityVisualStyles.cardBorder}
    ${isDragging ? 'opacity-40 border-dashed border-brand-300 dark:border-brand-500 bg-slate-50 dark:bg-slate-800/60' : ''}
    ${isDragOverlayElement ? 'shadow-premium border-brand-500 scale-[1.02] cursor-grabbing ring-2 ring-brand-500/10 rotate-1' : ''}
  `;

  return (
    <div
      ref={setNodeRef}
      style={dragTransformStyles}
      className={taskCardClassNameStyles}
      role="listitem"
      aria-label={`Task: ${taskTitle}. Status: ${taskStatus}. Priority: ${taskPriority}`}
    >
      {!isDragOverlayElement && (
        <div
          {...attributes}
          {...listeners}
          className="p-1 -ml-1 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 cursor-grab active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-brand-500 outline-none transition-colors"
          title="Drag to reorder or move task"
          aria-label="Drag handle"
        >
          <GripVertical className="h-4 w-4" />
        </div>
      )}

      <div className="flex-1 min-w-0 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold border transition-colors ${taskPriorityVisualStyles.badge}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${taskPriorityVisualStyles.indicator}`} />
            <span>{taskPriorityVisualStyles.label}</span>
          </span>
          
          <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            <span>{formatDateTimeForDisplay(taskCreationTimestamp).split(' at ')[0]}</span>
          </span>
        </div>

        {isTitleEditingActive ? (
          <input
            ref={editTitleInputRef}
            type="text"
            value={editedTaskTitleValue}
            onChange={(e) => setEditedTaskTitleValue(e.target.value)}
            onBlur={handleSaveEditedTitleClick}
            onKeyDown={handleEditInputKeyDown}
            className="w-full px-2 py-1 text-sm text-slate-900 dark:text-slate-100 border border-brand-400 dark:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 rounded bg-brand-50/20 dark:bg-slate-950"
            aria-label="Edit task title"
          />
        ) : (
          <h4
            onClick={() => setIsTitleEditingActive(true)}
            className="text-sm font-semibold text-slate-800 dark:text-slate-200 leading-snug cursor-text hover:text-slate-900 dark:hover:text-white break-words group-hover:underline underline-offset-2 decoration-slate-300 dark:decoration-slate-700"
            title="Click to edit task title"
          >
            {taskTitle}
          </h4>
        )}

        <div className="flex items-center justify-end pt-1.5 border-t border-slate-100 dark:border-slate-800/60 gap-2">
          <button
            onClick={handleDeleteButtonClick}
            className="p-1.5 rounded-lg text-slate-400 dark:text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 border border-transparent hover:border-rose-100 dark:hover:border-rose-900/30 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-rose-500 outline-none"
            title="Delete task"
            aria-label={`Delete task: ${taskTitle}`}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
});

export default TaskCardItem;
