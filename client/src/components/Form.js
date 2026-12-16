import React, { useRef, useState } from "react";

import Icon from "./Icon";
import { formatDue, todayKey } from "../utils/dates";

// Opens the browser's native date picker (Chrome, Edge, Firefox, Safari 16+).
// If that isn't possible, focus the input so it can still be edited directly.
const openPicker = (input) => {
  if (!input) return;
  if (typeof input.showPicker === "function") {
    try {
      input.showPicker();
      return;
    } catch (error) {
      // Some contexts (e.g. cross-origin iframes) refuse; fall back to focus.
    }
  }
  input.focus();
};

const Form = ({ onAdd }) => {
  const [text, setText] = useState("");
  const [date, setDate] = useState(todayKey);
  const inputRef = useRef(null);
  const dateInputRef = useRef(null);

  const trimmed = text.trim();
  const dueLabel = formatDue(date);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!trimmed) return;

    onAdd(trimmed, date);
    setText("");
    setDate(todayKey());
    inputRef.current.focus();
  };

  return (
    <form className="composer" onSubmit={handleSubmit}>
      <label htmlFor="new-task" className="sr-only">
        New task
      </label>
      <input
        id="new-task"
        ref={inputRef}
        className="composer-input"
        type="text"
        placeholder="Add a task…"
        value={text}
        onChange={(e) => setText(e.target.value)}
        autoComplete="off"
        maxLength={200}
      />

      <div className="composer-actions">
        {/* Keyboard users get one button stop; mouse and touch land on the
            invisible native date input layered on top of it. */}
        <div className="date-pill">
          <button
            type="button"
            className="date-pill-button"
            onClick={() => openPicker(dateInputRef.current)}
            aria-label={`Due date: ${dueLabel}`}
          >
            <Icon name="calendar" size={16} />
            {dueLabel}
          </button>
          <input
            ref={dateInputRef}
            className="date-pill-input"
            type="date"
            tabIndex={-1}
            value={date}
            onChange={(e) => setDate(e.target.value || todayKey())}
            onClick={(e) => openPicker(e.currentTarget)}
            aria-label="Due date"
          />
        </div>

        <button
          type="submit"
          className="add-button"
          disabled={!trimmed}
          aria-label="Add task"
        >
          <Icon name="plus" size={20} />
        </button>
      </div>
    </form>
  );
};

export default Form;
