import ToDoItem from './ToDoItem';

/**
 * ToDoList Component
 * Renders the list of to-do items dynamically using the .map() function.
 * Each item is given a unique key via todo.id.
 *
 * Props:
 *   - todos    : Array<{ id, text, completed }> — filtered list of to-dos
 *   - onToggle : (id) => void
 *   - onDelete : (id) => void
 *   - onEdit   : (id, newText) => void
 */
function ToDoList({ todos, onToggle, onDelete, onEdit }) {
  // Show an empty-state message when there are no items
  if (todos.length === 0) {
    return (
      <div className="todo-list-empty">
        <span className="empty-icon">📋</span>
        <p className="empty-title">No tasks here</p>
        <p className="empty-subtitle">Add a new task to get started!</p>
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <ToDoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}

export default ToDoList;
