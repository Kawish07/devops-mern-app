import { useEffect, useState } from "react";
import { listTasks, addTask, setDone, removeTask } from "./api.js";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const run = async (fn) => {
    try {
      setError("");
      await fn();
    } catch (e) {
      setError(e.message);
    }
  };

  useEffect(() => {
    run(async () => setTasks(await listTasks())).finally(() => setLoading(false));
  }, []);

  const onAdd = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    run(async () => {
      const t = await addTask(title);
      setTasks((prev) => [t, ...prev]);
      setTitle("");
    });
  };

  const onToggle = (t) =>
    run(async () => {
      const updated = await setDone(t._id, !t.done);
      setTasks((prev) => prev.map((x) => (x._id === t._id ? updated : x)));
    });

  const onDelete = (t) =>
    run(async () => {
      await removeTask(t._id);
      setTasks((prev) => prev.filter((x) => x._id !== t._id));
    });

  const remaining = tasks.filter((t) => !t.done).length;

  return (
    <main className="board">
      <h1> My Task board</h1>
      <p className="count">{remaining} open, {tasks.length - remaining} done</p>

      <form onSubmit={onAdd} className="add">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs doing?"
          maxLength={120}
          aria-label="New task title"
        />
        <button type="submit">Add task</button>
      </form>

      {error && <p className="error" role="alert">{error}</p>}
      {loading && <p className="muted">Loading tasks...</p>}
      {!loading && tasks.length === 0 && <p className="muted">No tasks yet. Add your first one above.</p>}

      <ul>
        {tasks.map((t) => (
          <li key={t._id} className={t.done ? "done" : ""}>
            <label>
              <input type="checkbox" checked={t.done} onChange={() => onToggle(t)} />
              <span>{t.title}</span>
            </label>
            <button className="link" onClick={() => onDelete(t)} aria-label={`Delete ${t.title}`}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
