import { useState, useMemo } from 'react';
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  closestCorners,
} from '@dnd-kit/core';
import {
  arrayMove,
  sortableKeyboardCoordinates,
} from '@dnd-kit/sortable';
import { BoardColumn } from './BoardColumn';
import { TaskCardItem } from './TaskCardItem';

export function KanbanBoard({ kanbanTasks, setKanbanTasks, searchQueryText, taskActionHandlers }) {
  const [currentlyDraggedTaskId, setCurrentlyDraggedTaskId] = useState(null);

  const dragPointerSensor = useSensor(PointerSensor, {
    activationConstraint: {
      distance: 8, 
    },
  });

  const dragTouchSensor = useSensor(TouchSensor, {
    activationConstraint: {
      delay: 200, 
      tolerance: 6,
    },
  });

  const dragKeyboardSensor = useSensor(KeyboardSensor, {
    coordinateGetter: sortableKeyboardCoordinates,
  });

  const dragBehaviorSensors = useSensors(dragPointerSensor, dragTouchSensor, dragKeyboardSensor);

  const searchFilteredTasks = useMemo(() => {
    const cleanQuery = searchQueryText.trim().toLowerCase();
    if (!cleanQuery) return kanbanTasks;
    return kanbanTasks.filter((taskItem) => taskItem.title.toLowerCase().includes(cleanQuery));
  }, [kanbanTasks, searchQueryText]);

  const todoTasksList = useMemo(() => searchFilteredTasks.filter((taskItem) => taskItem.status === 'todo'), [searchFilteredTasks]);
  const inProgressTasksList = useMemo(() => searchFilteredTasks.filter((taskItem) => taskItem.status === 'inProgress'), [searchFilteredTasks]);
  const completedTasksList = useMemo(() => searchFilteredTasks.filter((taskItem) => taskItem.status === 'done'), [searchFilteredTasks]);

  const currentlyDraggedTaskItem = useMemo(() => {
    if (!currentlyDraggedTaskId) return null;
    return kanbanTasks.find((taskItem) => taskItem.id === currentlyDraggedTaskId);
  }, [currentlyDraggedTaskId, kanbanTasks]);

  const handleTaskDragStart = (event) => {
    setCurrentlyDraggedTaskId(event.active.id);
  };

  const handleTaskDragOverColumnOrCard = (event) => {
    const { active: draggedElement, over: dropTargetElement } = event;
    if (!dropTargetElement) return;

    const draggedElementId = draggedElement.id;
    const dropTargetElementId = dropTargetElement.id;

    if (draggedElementId === dropTargetElementId) return;

    const currentlyDraggedTaskItem = kanbanTasks.find((taskItem) => taskItem.id === draggedElementId);
    if (!currentlyDraggedTaskItem) return;

    const isDropTargetAColumn = ['todo', 'inProgress', 'done'].includes(dropTargetElementId);

    if (isDropTargetAColumn) {
      const targetTaskStatus = dropTargetElementId;
      if (currentlyDraggedTaskItem.status !== targetTaskStatus) {
        setKanbanTasks((prevTasks) => {
          return prevTasks.map((taskItem) => {
            if (taskItem.id === draggedElementId) {
              return { ...taskItem, status: targetTaskStatus };
            }
            return taskItem;
          });
        });
      }
    } else {
      const dropTargetTaskItem = kanbanTasks.find((taskItem) => taskItem.id === dropTargetElementId);
      if (!dropTargetTaskItem) return;

      if (currentlyDraggedTaskItem.status !== dropTargetTaskItem.status) {
        setKanbanTasks((prevTasks) => {
          const draggedTaskIndex = prevTasks.findIndex((taskItem) => taskItem.id === draggedElementId);
          const dropTargetTaskIndex = prevTasks.findIndex((taskItem) => taskItem.id === dropTargetElementId);

          const updatedTasksArray = [...prevTasks];
          updatedTasksArray[draggedTaskIndex] = { ...updatedTasksArray[draggedTaskIndex], status: dropTargetTaskItem.status };

          return arrayMove(updatedTasksArray, draggedTaskIndex, dropTargetTaskIndex);
        });
      }
    }
  };

  const handleTaskDragEnd = (event) => {
    const { active: draggedElement, over: dropTargetElement } = event;
    setCurrentlyDraggedTaskId(null);
    if (!dropTargetElement) return;

    const draggedElementId = draggedElement.id;
    const dropTargetElementId = dropTargetElement.id;

    const currentlyDraggedTaskItem = kanbanTasks.find((taskItem) => taskItem.id === draggedElementId);
    if (!currentlyDraggedTaskItem) return;

    const isDropTargetAColumn = ['todo', 'inProgress', 'done'].includes(dropTargetElementId);

    if (isDropTargetAColumn) {
      const targetTaskStatus = dropTargetElementId;
      if (currentlyDraggedTaskItem.status !== targetTaskStatus) {
        setKanbanTasks((prevTasks) => {
          return prevTasks.map((taskItem) => (taskItem.id === draggedElementId ? { ...taskItem, status: targetTaskStatus } : taskItem));
        });
      }
    } else {
      const dropTargetTaskItem = kanbanTasks.find((taskItem) => taskItem.id === dropTargetElementId);
      if (!dropTargetTaskItem) return;

      setKanbanTasks((prevTasks) => {
        const draggedTaskIndex = prevTasks.findIndex((taskItem) => taskItem.id === draggedElementId);
        const dropTargetTaskIndex = prevTasks.findIndex((taskItem) => taskItem.id === dropTargetElementId);

        let reorderedTasksArray = [...prevTasks];

        if (reorderedTasksArray[draggedTaskIndex].status !== dropTargetTaskItem.status) {
          reorderedTasksArray[draggedTaskIndex] = { ...reorderedTasksArray[draggedTaskIndex], status: dropTargetTaskItem.status };
        }

        return arrayMove(reorderedTasksArray, draggedTaskIndex, dropTargetTaskIndex);
      });
    }
  };

  return (
    <DndContext
      sensors={dragBehaviorSensors}
      collisionDetection={closestCorners}
      onDragStart={handleTaskDragStart}
      onDragOver={handleTaskDragOverColumnOrCard}
      onDragEnd={handleTaskDragEnd}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
        <BoardColumn
          columnCategoryId="todo"
          columnDisplayName="To Do"
          columnTaskItems={todoTasksList}
          taskActionHandlers={taskActionHandlers}
        />

        <BoardColumn
          columnCategoryId="inProgress"
          columnDisplayName="In Progress"
          columnTaskItems={inProgressTasksList}
          taskActionHandlers={taskActionHandlers}
        />

        <div className="col-span-1 md:col-span-2 lg:col-span-1">
          <BoardColumn
            columnCategoryId="done"
            columnDisplayName="Done"
            columnTaskItems={completedTasksList}
            taskActionHandlers={taskActionHandlers}
          />
        </div>
      </div>

      <DragOverlay dropAnimation={{ duration: 250, easing: 'cubic-bezier(0.18, 0.89, 0.32, 1.28)' }}>
        {currentlyDraggedTaskItem ? (
          <TaskCardItem
            kanbanTaskItem={currentlyDraggedTaskItem}
            taskActionHandlers={taskActionHandlers}
            isDragOverlayElement={true}
          />
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}

export default KanbanBoard;
