import { useEffect, useState } from "react";
import "./TodoApp.css";

export default function TodoApp() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todos"));
    if (saved) setTodos(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (!task) return;
    setTodos([...todos, { id: Date.now(), task, done: false, priority: "Low" }]);
    setTask("");
  };

  const filteredTodos =
    filter === "All"
      ? todos
      : filter === "Active"
      ? todos.filter(t => !t.done)
      : todos.filter(t => t.done);

  return (
    <div className="todo-app">
      <h2>Todo App</h2>
      <div className="row">
        <input type="text" value={task} onChange={e => setTask(e.target.value)} />
        <button onClick={addTodo}>Add</button>
      </div>

      <div className="filters">
        {["All", "Active", "Completed"].map(f => (
          <button key={f} className={filter===f?"":"secondary"} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>

      {filteredTodos.map(todo => (
        <div key={todo.id} className="todo-item">
          <input type="checkbox" checked={!!todo.done} onChange={() =>
            setTodos(todos.map(t => t.id === todo.id ? { ...t, done: !t.done } : t))
          } />
          <span className="task" style={{ textDecoration: todo.done ? "line-through" : "" }}>
            {todo.task}
          </span>
          <select value={todo.priority} onChange={e =>
            setTodos(todos.map(t => t.id === todo.id ? { ...t, priority: e.target.value } : t))
          } className="priority">
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
          <button className="delete" onClick={() => setTodos(todos.filter(t => t.id !== todo.id))}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
