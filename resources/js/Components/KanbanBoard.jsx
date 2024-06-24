import React, { useState, useEffect } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { TASK_STATUS_TEXT_MAP } from "@/constants";

const initialColumns = {
  to_do: {
    name: TASK_STATUS_TEXT_MAP['to_do'],
    items: []
  },
  in_progress: {
    name: TASK_STATUS_TEXT_MAP['in_progress'],
    items: []
  },
  pending: {
    name: TASK_STATUS_TEXT_MAP['pending'],
    items: []
  },
  rejected: {
    name: TASK_STATUS_TEXT_MAP['rejected'],
    items: []
  },
  completed: {
    name: TASK_STATUS_TEXT_MAP['completed'],
    items: []
  }
};

const KanbanBoard = ({ tasks }) => {
  const [columns, setColumns] = useState(initialColumns);

  useEffect(() => {
    // Reset columns to initial state
    const resetColumns = {
      to_do: { ...initialColumns.to_do, items: [] },
      pending: { ...initialColumns.pending, items: [] },
      in_progress: { ...initialColumns.in_progress, items: [] },
      rejected: { ...initialColumns.rejected, items: [] },
      completed: { ...initialColumns.completed, items: [] }
    };
    tasks.data.map(task => {
      if (resetColumns[task.status]) {
        resetColumns[task.status].items.push(task);
      } else {
        resetColumns.todo.items.push(task);
      }
    });
    setColumns(resetColumns);
  }, [tasks]);

  const onDragEnd = (result) => {
    if (!result.destination) return;

    const { source, destination } = result;

    if (source.droppableId !== destination.droppableId) {
      const sourceColumn = columns[source.droppableId];
      const destColumn = columns[destination.droppableId];
      const sourceItems = [...sourceColumn.items];
      const destItems = [...destColumn.items];
      const [removed] = sourceItems.splice(source.index, 1);
      destItems.splice(destination.index, 0, removed);
      setColumns({
        ...columns,
        [source.droppableId]: {
          ...sourceColumn,
          items: sourceItems
        },
        [destination.droppableId]: {
          ...destColumn,
          items: destItems
        }
      });
    } else {
      const column = columns[source.droppableId];
      const copiedItems = [...column.items];
      const [removed] = copiedItems.splice(source.index, 1);
      copiedItems.splice(destination.index, 0, removed);
      setColumns({
        ...columns,
        [source.droppableId]: {
          ...column,
          items: copiedItems
        }
      });
    }
  };

  return (
    <div className="kanban-board" style={{ display: 'flex', justifyContent: 'space-between' }}>
      <DragDropContext onDragEnd={onDragEnd}>
        {Object.entries(columns).map(([columnId, column], index) => (
          <div key={columnId} style={{ margin: '0 8px', flex: 1 }}>
            <h2>{column.name}</h2>
            <Droppable droppableId={columnId} key={columnId}>
              {(provided, snapshot) => (
                <div
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                  style={{
                    background: snapshot.isDraggingOver ? 'lightblue' : 'lightgrey',
                    padding: 4,
                    width: 200,
                    minHeight: 500
                  }}
                >
                  {column.items.map((task, index) => (
                    <Draggable
                      key={task.id}
                      draggableId={task.id.toString()}
                      index={index}
                    >
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          style={{
                            userSelect: 'none',
                            padding: 16,
                            margin: '0 0 8px 0',
                            minHeight: '50px',
                            backgroundColor: snapshot.isDragging ? '#263B4A' : '#456C86',
                            color: 'white',
                            ...provided.draggableProps.style
                          }}
                        >
                          {task.name}
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </div>
        ))}
      </DragDropContext>
    </div>
  );
};

export default KanbanBoard;