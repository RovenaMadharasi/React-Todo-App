import { useState } from 'react';
import Header from './components/Header';
import Main from './components/Main';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');

  const addTodo = (name, desc) => {
    const newTodo = {
      id: Date.now(),
      todoName: name,
      todoDesc: desc,
      status: 'Not Completed',
    };
    setTodos([...todos, newTodo]);
  };

  const updateTodoStatus = (status, id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, status: status } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const editTodo = (name, desc, id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, todoName: name, todoDesc: desc }
          : todo
      )
    );
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'all') return true;
    return todo.status === filter;
  });

  return (
    <div className="container">
      <h1 className="title">My Todo App</h1>
      <Header addTodo={addTodo} />
      <Main
        todos={filteredTodos}
        filter={filter}
        setFilter={setFilter}
        updateTodoStatus={updateTodoStatus}
        deleteTodo={deleteTodo}
        editTodo={editTodo}
      />
    </div>
  );
}

export default App;