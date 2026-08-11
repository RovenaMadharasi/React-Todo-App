import { useState } from 'react';

function TodoCard({
  todo,
  updateTodoStatus,
  deleteTodo,
  editTodo,
}) {
  const [isEdit, setIsEdit] = useState(false);
  const [name, setName] = useState(todo.todoName);
  const [desc, setDesc] = useState(todo.todoDesc);

  const handleSave = () => {
    editTodo(name, desc, todo.id);
    setIsEdit(false);
  };

  return (
    <div className="todo-card">
      {isEdit ? (
        <>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          />

          <button className="save-btn" onClick={handleSave}>
            Save
          </button>
        </>
      ) : (
        <>
          <h3>{todo.todoName}</h3>
          <p>{todo.todoDesc}</p>

          <p>
            Status:{' '}
            <span
              className={
                todo.status === 'Completed'
                  ? 'completed'
                  : 'not-completed'
              }
            >
              {todo.status}
            </span>
          </p>

          <select
            value={todo.status}
            onChange={(e) =>
              updateTodoStatus(e.target.value, todo.id)
            }
          >
            <option value="Completed">Completed</option>
            <option value="Not Completed">
              Not Completed
            </option>
          </select>

          <div className="btn-container">
            <button
              className="edit-btn"
              onClick={() => setIsEdit(true)}
            >
              Edit
            </button>

            <button
              className="delete-btn"
              onClick={() => deleteTodo(todo.id)}
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default TodoCard;