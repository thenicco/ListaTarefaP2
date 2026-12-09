import { test } from "node:test";
import assert from "node:assert/strict";
import { addTask, toggleTask, removeTask, countPending } from "../src/tasks.js";

test("addTask adiciona uma tarefa com id e done=false", () => {
  const r = addTask([], "Estudar CI/CD");
  assert.deepEqual(r, [{ id: 1, text: "Estudar CI/CD", done: false }]);
});

test("addTask ignora texto vazio ou só com espaços", () => {
  assert.equal(addTask([], "   ").length, 0);
});

test("toggleTask alterna o estado da tarefa", () => {
  const r = toggleTask(addTask([], "A"), 1);
  assert.equal(r[0].done, true);
});

test("removeTask remove a tarefa pelo id", () => {
  const tasks = addTask(addTask([], "A"), "B");
  assert.deepEqual(removeTask(tasks, 1).map((t) => t.text), ["B"]);
});

test("countPending conta apenas tarefas não concluídas", () => {
  const tasks = toggleTask(addTask(addTask([], "A"), "B"), 1);
  assert.equal(countPending(tasks), 1);
});
