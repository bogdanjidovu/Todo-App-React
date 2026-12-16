import React from "react";

import { FILTERS } from "../utils/filters";

const Filters = ({ value, counts, onChange }) => (
  <div className="filters" role="group" aria-label="Filter tasks">
    {FILTERS.map((filter) => (
      <button
        key={filter.id}
        type="button"
        className="chip"
        aria-pressed={value === filter.id}
        onClick={() => onChange(filter.id)}
      >
        {filter.label}
        <span className="chip-count">{counts[filter.id]}</span>
      </button>
    ))}
  </div>
);

export default Filters;
