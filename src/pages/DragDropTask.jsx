import { useState } from 'react';
import './DragDropTask.css';

const INITIAL_TASKS = {
  Today: [],
  Tomorrow: [],
  'This Week': [],
  'Next Week': [],
  Unplanned: [
    { id: '1', text: 'Task 1' },
    { id: '2', text: 'Task 2' },
    { id: '3', text: 'Task 3' },
    { id: '4', text: 'Task 4' },
    { id: '5', text: 'Task 5' },
    { id: '6', text: 'Task 6' },
    { id: '7', text: 'Task 7' },
    { id: '8', text: 'Task 8' },
    { id: '9', text: 'Task 9' },
    { id: '10', text: 'Task 10' },
  ],
};

function DragDropTask() {
  const [columns, setColumns] = useState(INITIAL_TASKS);
  const [draggedItem, setDraggedItem] = useState(null);

  const handleDragStart = (task, sourceCol) => {
    setDraggedItem({ task, sourceCol });
  };

  const handleDragOver = (e) => {
    e.preventDefault(); // Required to allow drop
  };

  const handleDrop = (targetCol) => {
    if (!draggedItem) return;
    const { task, sourceCol } = draggedItem;

    if (sourceCol === targetCol) return;

    setColumns(prev => {
      // Remove from source block
      const sourceList = prev[sourceCol].filter(t => t.id !== task.id);
      // Append to target block
      const targetList = [...prev[targetCol], task];

      return {
        ...prev,
        [sourceCol]: sourceList,
        [targetCol]: targetList,
      };
    });

    setDraggedItem(null);
  };

  return (
    <div className="dragdrop-page">
      <div className="dragdrop-header">
        <h1>Task 5 - Drag & Drop Task Board</h1>
        <p>Drag tasks between blocks to categorize your schedule</p>
      </div>

      <div className="dragdrop-board">
        {/* Row 1: Today & Tomorrow */}
        <div className="board-row">
          <BlockCard
            title="Today"
            tasks={columns.Today}
            onDragStart={(t) => handleDragStart(t, 'Today')}
            onDragOver={handleDragOver}
            onDrop={() => handleDrop('Today')}
          />
          <BlockCard
            title="Tomorrow"
            tasks={columns.Tomorrow}
            onDragStart={(t) => handleDragStart(t, 'Tomorrow')}
            onDragOver={handleDragOver}
            onDrop={() => handleDrop('Tomorrow')}
          />
        </div>

        {/* Row 2: This Week & Next Week */}
        <div className="board-row">
          <BlockCard
            title="This Week"
            tasks={columns['This Week']}
            onDragStart={(t) => handleDragStart(t, 'This Week')}
            onDragOver={handleDragOver}
            onDrop={() => handleDrop('This Week')}
          />
          <BlockCard
            title="Next Week"
            tasks={columns['Next Week']}
            onDragStart={(t) => handleDragStart(t, 'Next Week')}
            onDragOver={handleDragOver}
            onDrop={() => handleDrop('Next Week')}
          />
        </div>

        {/* Row 3: Unplanned (Full width or centered) */}
        <div className="board-row full-width">
          <BlockCard
            title="Unplanned"
            tasks={columns.Unplanned}
            onDragStart={(t) => handleDragStart(t, 'Unplanned')}
            onDragOver={handleDragOver}
            onDrop={() => handleDrop('Unplanned')}
          />
        </div>
      </div>
    </div>
  );
}

function BlockCard({ title, tasks, onDragStart, onDragOver, onDrop }) {
  return (
    <div
      className="task-block"
      onDragOver={onDragOver}
      onDrop={onDrop}
    >
      <div className="block-header">
        <h3>{title}</h3>
        <span className="task-count-badge">{tasks.length}</span>
      </div>

      <div className="task-list">
        {tasks.length === 0 ? (
          <div className="drop-placeholder">Drop tasks here</div>
        ) : (
          tasks.map(task => (
            <div
              key={task.id}
              className="task-card"
              draggable
              onDragStart={() => onDragStart(task)}
            >
              <span>:: {task.text}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default DragDropTask;
