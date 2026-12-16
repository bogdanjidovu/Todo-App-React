import React, { useCallback, useEffect, useMemo, useState } from "react";
import dayjs from "dayjs";
import "./App.css";

import Form from "./components/Form";
import Filters from "./components/Filters";
import TodoList from "./components/TodoList";
import Toast from "./components/Toast";
import { toDateKey } from "./utils/dates";
import { FILTERS, getFilter } from "./utils/filters";

const STORAGE_KEY = "todos";

const createId = () =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

// Reads saved todos, including ones saved by earlier versions of the app
// (which stored extra derived fields and full timestamps as deadlines).
const loadTodos = () => {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(stored)) return [];

    return stored
      .filter((todo) => todo && typeof todo.text === "string")
      .map((todo) => ({
        id: todo.id != null ? todo.id : createId(),
        text: todo.text,
        completed: Boolean(todo.completed),
        deadline: toDateKey(todo.deadline),
      }));
  } catch (error) {
    return [];
  }
};

const byDeadline = (a, b) =>
  a.deadline < b.deadline ? -1 : a.deadline > b.deadline ? 1 : 0;

function App() {
  const [todos, setTodos] = useState(loadTodos);
  const [filterId, setFilterId] = useState("all");
  const [lastDeleted, setLastDeleted] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const filter = getFilter(filterId);

  const visibleTodos = useMemo(
    () => todos.filter(filter.test).sort(byDeadline),
    [todos, filter]
  );

  const counts = useMemo(() => {
    const result = {};
    FILTERS.forEach((f) => {
      result[f.id] = todos.filter(f.test).length;
    });
    return result;
  }, [todos]);

  const completedCount = counts.completed;
  const total = todos.length;
  const emptyState = total === 0 ? FILTERS[0] : filter;

  const addTodo = (text, deadline) => {
    const todo = { id: createId(), text, completed: false, deadline };
    setTodos((prev) => [...prev, todo]);

    // Don't let a new task vanish behind the active filter.
    if (!filter.test(todo)) setFilterId("all");
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    const index = todos.findIndex((todo) => todo.id === id);
    if (index === -1) return;

    setLastDeleted({ todo: todos[index], index });
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const undoDelete = () => {
    if (!lastDeleted) return;
    const { todo, index } = lastDeleted;

    setTodos((prev) => {
      const next = [...prev];
      next.splice(index, 0, todo);
      return next;
    });
    setLastDeleted(null);

    // The Undo button is going away; put focus back on the restored task,
    // or on the task input if the current filter hides it.
    setTimeout(() => {
      const target =
        document.getElementById(`todo-check-${todo.id}`) ||
        document.getElementById("new-task");
      if (target) target.focus();
    }, 0);
  };

  const dismissToast = useCallback(() => setLastDeleted(null), []);

  return (
    <main className="app">
      <header className="app-header">
        <div>
          <p className="app-date">{dayjs().format("dddd, D MMMM")}</p>
          <h1 className="app-title">Tasks</h1>
        </div>
        {total > 0 && (
          <p className="app-progress-label">
            {completedCount} of {total} done
          </p>
        )}
      </header>

      {total > 0 && (
        <div className="progress" aria-hidden="true">
          <div
            className="progress-bar"
            style={{ transform: `scaleX(${completedCount / total})` }}
          />
        </div>
      )}

      <Form onAdd={addTodo} />

      {total > 0 && (
        <Filters value={filterId} counts={counts} onChange={setFilterId} />
      )}

      <TodoList
        todos={visibleTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        emptyTitle={emptyState.emptyTitle}
        emptyHint={emptyState.emptyHint}
      />

      <div className="toast-region" role="status" aria-live="polite">
        {lastDeleted && (
          <Toast
            key={lastDeleted.todo.id}
            message="Task deleted"
            actionLabel="Undo"
            onAction={undoDelete}
            onDismiss={dismissToast}
          />
        )}
      </div>
    </main>
  );
}

export default App;
