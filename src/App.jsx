import { useState } from 'react';
import Header from './components/Header';
import ToDoList from './components/ToDoList';
import './App.css';

/**
 * App Component — root of the To-Do List application.
 *
 * State:
 *   - todos       : Array<{ id, text, completed }> — full list of to-do items
 *   - inputValue  : string — controlled input for adding new items
 *   - filter      : 'all' | 'active' | 'completed' — current view filter
 *
 * Functions passed as props:
 *   - addTodo, toggleTodo, deleteTodo, editTodo
 */
function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all');

  /* ---- Event Handlers ---- */

  /** Add a new to-do item */
  const addTodo = (e) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) return;

    const newTodo = {
      id: Date.now(),
      text: trimmed,
      completed: false,
    };

    setTodos((prev) => [newTodo, ...prev]);
    setInputValue('');
  };

  /** Toggle the completed state of a to-do item */
  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  /** Delete a to-do item */
  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  /** Edit the text of a to-do item */
  const editTodo = (id, newText) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  };

  /** Clear all completed items */
  const clearCompleted = () => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  };

  /* ---- Derived Data ---- */

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const totalCount = todos.length;
  const completedCount = todos.filter((t) => t.completed).length;
  const activeCount = totalCount - completedCount;

  /* ---- Render ---- */

  return (
    <div className="app-container">
      {/* Header */}
      <Header />

      {/* Add Todo Form */}
      <form className="add-todo-form" onSubmit={addTodo}>
        <input
          id="add-todo-input"
          className="add-todo-input"
          type="text"
          placeholder="What needs to be done?"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          aria-label="New to-do item"
        />
        <button id="add-todo-btn" className="add-todo-btn" type="submit">
          <span className="btn-icon">+</span> Add
        </button>
      </form>

      {/* Stats Bar — only shown when items exist */}
      {totalCount > 0 && (
        <div className="stats-bar">
          <div className="stats-info">
            <span className="stat-item">
              Total: <span>{totalCount}</span>
            </span>
            <span className="stat-item completed">
              Done: <span>{completedCount}</span>
            </span>
            <span className="stat-item pending">
              Pending: <span>{activeCount}</span>
            </span>
          </div>
          {completedCount > 0 && (
            <button
              id="clear-completed-btn"
              className="clear-completed-btn"
              onClick={clearCompleted}
            >
              Clear done
            </button>
          )}
        </div>
      )}

      {/* Filter Tabs */}
      {totalCount > 0 && (
        <div className="filter-tabs" role="tablist" aria-label="Filter tasks">
          {['all', 'active', 'completed'].map((f) => (
            <button
              key={f}
              role="tab"
              id={`filter-${f}`}
              className={`filter-tab${filter === f ? ' active' : ''}`}
              onClick={() => setFilter(f)}
              aria-selected={filter === f}
            >
              {f}
            </button>
          ))}
        </div>
      )}

      {/* To-Do List */}
      <ToDoList
        todos={filteredTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
      />
    </div>
  );
}

export default App;
