import { addTask, toggleTask, removeTask, countPending } from "./tasks.js";

let tasks = [];
const form = document.getElementById("form");
const input = document.getElementById("input");
const list = document.getElementById("list");
const counter = document.getElementById("counter");

function render() {
  list.innerHTML = "";
  for (const t of tasks) {
    const li = document.createElement("li");
    if (t.done) li.classList.add("done");

    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = t.done;
    check.addEventListener("change", () => { tasks = toggleTask(tasks, t.id); render(); });

    const span = document.createElement("span");
    span.textContent = t.text;

    const del = document.createElement("button");
    del.textContent = "✕";
    del.setAttribute("aria-label", "Remover tarefa");
    del.addEventListener("click", () => { tasks = removeTask(tasks, t.id); render(); });

    li.append(check, span, del);
    list.append(li);
  }
  counter.textContent = `${countPending(tasks)} pendente(s)`;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  tasks = addTask(tasks, input.value);
  input.value = "";
  render();
});

render();
