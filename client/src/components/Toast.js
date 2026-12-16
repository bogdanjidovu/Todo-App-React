import React, { useEffect, useState } from "react";

// A short-lived message with one action. The countdown pauses while the
// pointer or keyboard focus is on it, so there's always time to react.
const Toast = ({ message, actionLabel, onAction, onDismiss, duration = 5000 }) => {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setTimeout(onDismiss, duration);
    return () => clearTimeout(timer);
  }, [paused, duration, onDismiss]);

  return (
    <div
      className="toast"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <span className="toast-message">{message}</span>
      <button type="button" className="toast-action" onClick={onAction}>
        {actionLabel}
      </button>
    </div>
  );
};

export default Toast;
