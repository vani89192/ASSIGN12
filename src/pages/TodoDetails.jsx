import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getTodoById } from "../api/todoService";

function TodoDetails() {
  const { id } = useParams();
  const [todo, setTodo] = useState(null);

  useEffect(() => {
    const fetchTodo = async () => {
      const data = await getTodoById(id);
      setTodo(data);
    };
    fetchTodo();
  }, [id]);

  if (!todo) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Todo Details</h2>
      <p><strong>ID:</strong> {todo.id}</p>
      <p><strong>Title:</strong> {todo.title}</p>
      <p><strong>Status:</strong> {todo.completed ? "Completed" : "Pending"}</p>
      <Link to="/">Back to List</Link>
    </div>
  );
}

export default TodoDetails;
