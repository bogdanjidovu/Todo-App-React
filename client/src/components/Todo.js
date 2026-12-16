import React from "react";

import Icon from "./Icon";
import { daysFromToday, formatDue } from "../utils/dates";

const Todo = ({ todo, onToggle, onDelete }) => {
  const checkboxId = `todo-check-${todo.id}`;
  const isOverdue = !todo.completed && daysFromToday(todo.deadline) < 0;

  const handleDelete = (e) => {
    // The row is about to disappear: hand keyboard focus to a neighbour
    // (or back to the task input) so it isn't dropped onto the page.
    const row = e.currentTarget.closest("li");
    const neighbour = row && (row.nextElementSibling || row.previousElementSibling);
    const target = neighbour
      ? neighbour.querySelector(".todo-check")
      : document.getElementById("new-task");
    if (target) target.focus();

    onDelete(todo.id);
  };

  return (
    <li className={`todo${todo.completed ? " is-completed" : ""}`}>
      <input
        id={checkboxId}
        className="todo-check"
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <label htmlFor={checkboxId} className="todo-text">
        {todo.text}
      </label>

      <span className={`todo-due${isOverdue ? " is-overdue" : ""}`}>
        {isOverdue && <Icon name="alert" size={14} />}
        {isOverdue && <span className="sr-only">Overdue, due </span>}
        {formatDue(todo.deadline)}
      </span>

      <button
        type="button"
        className="icon-button todo-delete"
        onClick={handleDelete}
        aria-label={`Delete task: ${todo.text}`}
      >
        <Icon name="trash" size={18} />
      </button>
    </li>
  );
};

export default Todo;
