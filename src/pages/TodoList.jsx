import React, { useEffect, useState } from "react";
import { getTodos } from "../api/todoService";
import { Link } from "react-router-dom";

function TodoList() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    const fetchTodos = async () => {
      const data = await getTodos();
      setTodos(data);
    };
    fetchTodos();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Todo List</h2>
      {todos.slice(0, 10).map((todo) => (
        <div key={todo.id} style={{ marginBottom: "10px" }}>
          <strong>{todo.title}</strong> - {todo.completed ? "Completed" : "Pending"} {" "}
          <Link to={`/todo/${todo.id}`}>View Details</Link>
        </div>
      ))}
    </div>
  );
}

export default TodoList;
