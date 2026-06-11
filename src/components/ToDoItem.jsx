import { useState } from 'react';

/**
 * ToDoItem Component
 * Renders a single to-do item with toggle, edit, and delete functionality.
 *
 * Props:
 *   - todo       : { id, text, completed } — the to-do data object
 *   - onToggle   : (id) => void            — marks item complete / incomplete
 *   - onDelete   : (id) => void            — removes the item
 *   - onEdit     : (id, newText) => void   — updates the item text
 */
function ToDoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  /** Save the edited text and exit edit mode */
  const handleSave = () => {
    const trimmed = editText.trim();
    if (trimmed && trimmed !== todo.text) {
      onEdit(todo.id, trimmed);
    }
    setIsEditing(false);
    setEditText(todo.text); // reset if cancelled implicitly
  };

  /** Cancel editing and revert text */
  const handleCancel = () => {
    setIsEditing(false);
    setEditText(todo.text);
  };

  /** Save on Enter key, cancel on Escape */
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') handleCancel();
  };

  // Build CSS class list
  const itemClasses = [
    'todo-item',
    todo.completed ? 'completed' : '',
    isEditing ? 'editing' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <li className={itemClasses}>
      {/* Checkbox — toggle completed */}
      <label className="todo-checkbox">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          aria-label={`Mark "${todo.text}" as ${todo.completed ? 'incomplete' : 'complete'}`}
        />
        <span className="checkmark">{todo.completed ? '✓' : ''}</span>
      </label>

      {/* Text or edit input */}
      {isEditing ? (
        <input
          className="todo-edit-input"
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
          aria-label="Edit to-do text"
        />
      ) : (
        <span className="todo-text">{todo.text}</span>
      )}

      {/* Action buttons */}
      <div className="todo-actions">
        {isEditing ? (
          <>
            <button
              className="action-btn save-btn"
              onClick={handleSave}
              title="Save"
              aria-label="Save edit"
            >
              ✓
            </button>
            <button
              className="action-btn cancel-btn"
              onClick={handleCancel}
              title="Cancel"
              aria-label="Cancel edit"
            >
              ✕
            </button>
          </>
        ) : (
          <>
            <button
              className="action-btn edit-btn"
              onClick={() => {
                setEditText(todo.text);
                setIsEditing(true);
              }}
              title="Edit"
              aria-label={`Edit "${todo.text}"`}
            >
              ✎
            </button>
            <button
              className="action-btn delete-btn"
              onClick={() => onDelete(todo.id)}
              title="Delete"
              aria-label={`Delete "${todo.text}"`}
            >
              🗑
            </button>
          </>
        )}
      </div>
    </li>
  );
}

export default ToDoItem;
