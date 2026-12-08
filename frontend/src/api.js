// Relative URL on purpose: the same build works in every environment.
const BASE = "/api/tasks";

async function request(url, options) {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed (${res.status})`);
  }
  return res.status === 204 ? null : res.json();
}

export const listTasks = () => request(BASE);
export const addTask = (title) => request(BASE, { method: "POST", body: JSON.stringify({ title }) });
export const setDone = (id, done) => request(`${BASE}/${id}`, { method: "PATCH", body: JSON.stringify({ done }) });
export const removeTask = (id) => request(`${BASE}/${id}`, { method: "DELETE" });
