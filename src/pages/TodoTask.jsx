import { useState } from 'react';
import { Plus, Trash2, CheckCircle, Circle, Search } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useApp } from '../context/AppContext';
import './TodoTask.css';

const CATEGORIES = ['All', 'Work', 'Personal', 'Urgent'];
const PRIORITIES = ['Low', 'Medium', 'High'];

function TodoTask() {
  const [todos, setTodos] = useLocalStorage('todos', []);
  const [input, setInput] = useState('');
  const [category, setCategory] = useState('Personal');
  const [priority, setPriority] = useState('Medium');
  const [filter, setFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const { showToast } = useApp();

  function addTodo() {
    const text = input.trim();
    if (!text) return;
    const todo = {
      id: Date.now(),
      text,
      category,
      priority,
      done: false,
      createdAt: new Date().toLocaleDateString(),
    };
    setTodos(prev => [todo, ...prev]);
    setInput('');
    showToast('Task added!', 'success');
  }

  function toggleTodo(id) {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  }

  function deleteTodo(id) {
    setTodos(prev => prev.filter(t => t.id !== id));
    showToast('Task removed', 'info');
  }

  function clearDone() {
    setTodos(prev => prev.filter(t => !t.done));
    showToast('Completed tasks cleared', 'success');
  }

  const filtered = todos.filter(t => {
    const catMatch = filter === 'All' || t.category === filter;
    const statusMatch = statusFilter === 'all' || (statusFilter === 'done' ? t.done : !t.done);
    const searchMatch = !search || t.text.toLowerCase().includes(search.toLowerCase());
    return catMatch && statusMatch && searchMatch;
  });

  const doneCount = todos.filter(t => t.done).length;

  function handleKey(e) {
    if (e.key === 'Enter') addTodo();
  }

  return (
    <div className="todo-page">
      <div className="todo-header">
        <div>
          <h1>Task Manager</h1>
          <p>{todos.length} tasks · {doneCount} completed</p>
        </div>
        {doneCount > 0 && (
          <button className="clear-btn" onClick={clearDone}>
            <Trash2 size={14} /> Clear done
          </button>
        )}
      </div>

      <div className="todo-add">
        <input
          type="text"
          placeholder="Add a new task..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKey}
          className="todo-input"
        />
        <select value={category} onChange={e => setCategory(e.target.value)} className="todo-select">
          {CATEGORIES.slice(1).map(c => <option key={c}>{c}</option>)}
        </select>
        <select value={priority} onChange={e => setPriority(e.target.value)} className="todo-select">
          {PRIORITIES.map(p => <option key={p}>{p}</option>)}
        </select>
        <button className="add-btn" onClick={addTodo}>
          <Plus size={18} />
        </button>
      </div>

      <div className="todo-filters">
        <div className="search-row">
          <Search size={15} />
          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="filter-group">
          {CATEGORIES.map(c => (
            <button
              key={c}
              className={`filter-btn ${filter === c ? 'active' : ''}`}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="filter-group">
          {['all', 'pending', 'done'].map(s => (
            <button
              key={s}
              className={`filter-btn ${statusFilter === s ? 'active' : ''}`}
              onClick={() => setStatusFilter(s)}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="todo-list">
        {filtered.length === 0 ? (
          <div className="todo-empty">
            <CheckCircle size={40} />
            <p>{todos.length === 0 ? 'No tasks yet. Add one above!' : 'No tasks match your filter'}</p>
          </div>
        ) : (
          filtered.map(todo => (
            <div className={`todo-item ${todo.done ? 'done' : ''}`} key={todo.id}>
              <button className="check-btn" onClick={() => toggleTodo(todo.id)}>
                {todo.done ? <CheckCircle size={20} color="#22c55e" /> : <Circle size={20} />}
              </button>
              <div className="todo-text-area">
                <p className="todo-text">{todo.text}</p>
                <div className="todo-meta">
                  <span className={`cat-badge cat-${todo.category.toLowerCase()}`}>{todo.category}</span>
                  <span className={`pri-badge pri-${todo.priority.toLowerCase()}`}>{todo.priority}</span>
                  <span className="todo-date">{todo.createdAt}</span>
                </div>
              </div>
              <button className="del-btn" onClick={() => deleteTodo(todo.id)}>
                <Trash2 size={15} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default TodoTask;
