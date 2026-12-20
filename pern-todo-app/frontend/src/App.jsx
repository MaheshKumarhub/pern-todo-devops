import { useEffect, useState } from "react";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadTodos() {
    try {
      const response = await fetch("/api/todos");
      if (!response.ok) throw new Error("Could not load tasks");
      setTodos(await response.json());
      setError("");
    } catch {
      setError("Cannot connect to the API. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadTodos(); }, []);

  async function addTodo(event) {
    event.preventDefault();
    if (!title.trim()) return;
    const response = await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title })
    });
    if (!response.ok) {
      setError("Could not add task");
      return;
    }
    setTitle("");
    loadTodos();
  }

  async function toggleTodo(todo) {
    await fetch(`/api/todos/${todo.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: todo.title, completed: !todo.completed })
    });
    loadTodos();
  }

  async function editTodo(todo) {
    const updatedTitle = window.prompt("Edit task", todo.title);
    if (updatedTitle === null || !updatedTitle.trim()) return;
    await fetch(`/api/todos/${todo.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: updatedTitle.trim(), completed: todo.completed })
    });
    loadTodos();
  }

  async function deleteTodo(id) {
    await fetch(`/api/todos/${id}`, { method: "DELETE" });
    loadTodos();
  }

  const completedCount = todos.filter((todo) => todo.completed).length;

  return (
    <main className="container">
      <header>
        <p className="eyebrow">SIMPLE TASK MANAGER</p>
        <h1>My Todo List</h1>
        <p className="subtitle">One task at a time. Keep moving forward.</p>
      </header>

      <form className="add-form" onSubmit={addTodo}>
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="What do you need to do?"
          maxLength={200}
        />
        <button type="submit">Add task</button>
      </form>

      <section className="summary">
        <span>{todos.length} total tasks</span>
        <span>{completedCount} completed</span>
      </section>

      {error && <p className="error">{error}</p>}
      {loading ? <p className="empty">Loading tasks...</p> :
        todos.length === 0 ? <p className="empty">No tasks yet. Add your first task above.</p> :
        <ul className="todo-list">
          {todos.map((todo) => (
            <li className={todo.completed ? "todo completed" : "todo"} key={todo.id}>
              <label>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo)}
                />
                <span>{todo.title}</span>
              </label>
              <div className="actions">
                <button className="edit" onClick={() => editTodo(todo)}>Edit</button>
                <button className="delete" onClick={() => deleteTodo(todo.id)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      }
      <footer>Built with React, Express and PostgreSQL</footer>
    </main>
  );
}
