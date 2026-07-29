import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useApp } from '../context/AppContext';
import { Plus, ListTodo, Trash2, FolderPlus, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './TaskLists.css';

const DEFAULT_LISTS = [
  { id: '1', title: 'Work Projects', description: 'Development sprint items & client deadlines', color: '#3b82f6', taskCount: 8, doneCount: 5 },
  { id: '2', title: 'Personal Goals', description: 'Fitness goals, reading list, personal hobbies', color: '#10b981', taskCount: 5, doneCount: 3 },
  { id: '3', title: 'Urgent Bug Fixes', description: 'Critical hotfixes & customer issues', color: '#ef4444', taskCount: 4, doneCount: 4 },
  { id: '4', title: 'Learning & Skill Up', description: 'React v19, Next.js, and TypeScript courses', color: '#8b5cf6', taskCount: 6, doneCount: 2 },
];

function TaskLists() {
  const [lists, setLists] = useLocalStorage('task_lists', DEFAULT_LISTS);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [color, setColor] = useState('#3b82f6');
  const [showModal, setShowModal] = useState(false);
  const { showToast } = useApp();

  const handleCreateList = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newList = {
      id: Date.now().toString(),
      title: title.trim(),
      description: description.trim() || 'Custom task collection',
      color,
      taskCount: 0,
      doneCount: 0,
    };

    setLists(prev => [newList, ...prev]);
    setTitle('');
    setDescription('');
    setShowModal(false);
    showToast('New task list created!', 'success');
  };

  const handleDeleteList = (id) => {
    setLists(prev => prev.filter(l => l.id !== id));
    showToast('Task list deleted', 'info');
  };

  return (
    <div className="tasklists-page">
      <div className="tasklists-header">
        <div>
          <h1>Task Lists Overview</h1>
          <p>Task 7: Manage & organize your task collections</p>
        </div>
        <button className="create-list-btn" onClick={() => setShowModal(true)}>
          <Plus size={16} /> Create Task List
        </button>
      </div>

      {showModal && (
        <div className="modal-backdrop">
          <div className="modal-card">
            <div className="modal-header">
              <h2><FolderPlus size={20} /> Create New List</h2>
              <button className="close-btn" onClick={() => setShowModal(false)}>&times;</button>
            </div>
            <form onSubmit={handleCreateList}>
              <div className="form-group">
                <label>List Title</label>
                <input
                  type="text"
                  placeholder="e.g. Q3 Roadmap"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <input
                  type="text"
                  placeholder="e.g. Planning items for Q3"
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>List Accent Color</label>
                <div className="color-picker font-row">
                  {['#3b82f6', '#10b981', '#ef4444', '#8b5cf6', '#f59e0b', '#ec4899'].map(c => (
                    <button
                      type="button"
                      key={c}
                      className={`color-dot ${color === c ? 'active' : ''}`}
                      style={{ backgroundColor: c }}
                      onClick={() => setColor(c)}
                    />
                  ))}
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="save-btn">Create List</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Grid of Task Lists */}
      <div className="lists-grid">
        {lists.map(list => {
          const percent = list.taskCount > 0 ? Math.round((list.doneCount / list.taskCount) * 100) : 0;
          return (
            <div className="list-card" key={list.id} style={{ borderTopColor: list.color }}>
              <div className="list-card-header">
                <div className="list-icon" style={{ backgroundColor: `${list.color}15`, color: list.color }}>
                  <ListTodo size={20} />
                </div>
                <button className="delete-list-btn" onClick={() => handleDeleteList(list.id)} title="Delete List">
                  <Trash2 size={15} />
                </button>
              </div>

              <h3>{list.title}</h3>
              <p className="list-desc">{list.description}</p>

              <div className="list-progress-section">
                <div className="progress-label">
                  <span>{list.doneCount} / {list.taskCount} completed</span>
                  <span className="percent-text">{percent}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${percent}%`, backgroundColor: list.color }} />
                </div>
              </div>

              <div className="list-footer">
                <Link to="/todos" className="open-list-link">
                  Open Tasks <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default TaskLists;
