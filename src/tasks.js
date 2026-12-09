// Lógica pura da lista de tarefas (sem DOM), fácil de testar.
export function addTask(tasks, text) {
  const clean = String(text ?? "").trim();
  if (!clean) return tasks;
  const id = tasks.length ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;
  return [...tasks, { id, text: clean, done: false }];
}

export function toggleTask(tasks, id) {
  return tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
}

export function removeTask(tasks, id) {
  return tasks.filter((t) => t.id !== id);
}

export function countPending(tasks) {
  return tasks.filter((t) => !t.done).length;
}
