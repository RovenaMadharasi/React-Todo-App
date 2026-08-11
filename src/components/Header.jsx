import { useState } from 'react';

function Header({ addTodo }) {
  const [todoName, setTodoName] = useState('');
  const [todoDesc, setTodoDesc] = useState('');

  const handleSubmit = () => {
    if (todoName.trim() === '' || todoDesc.trim() === '') return;

    addTodo(todoName, todoDesc);
    setTodoName('');
    setTodoDesc('');
  };

  return (
    <div className="header">
      <input
        type="text"
        placeholder="Todo Name"
        value={todoName}
        onChange={(e) => setTodoName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Description"
        value={todoDesc}
        onChange={(e) => setTodoDesc(e.target.value)}
      />

      <button onClick={handleSubmit}>Add Todo</button>
    </div>
  );
}

export default Header;