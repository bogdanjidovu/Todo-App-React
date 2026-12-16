import React from "react";

import Icon from "./Icon";
import Todo from "./Todo";

const TodoList = ({ todos, onToggle, onDelete, emptyTitle, emptyHint }) => {
  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <Icon name="checkCircle" size={28} className="empty-state-icon" />
        <p className="empty-state-title">{emptyTitle}</p>
        <p className="empty-state-hint">{emptyHint}</p>
      </div>
    );
  }

  return (
    <ul className="todo-list" aria-label="Tasks">
      {todos.map((todo) => (
        <Todo
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
};

export default TodoList;
