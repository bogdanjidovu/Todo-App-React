import { daysFromToday } from "./dates";

export const FILTERS = [
  {
    id: "all",
    label: "All",
    test: () => true,
    emptyTitle: "No tasks yet",
    emptyHint: "Add your first task above to get started.",
  },
  {
    id: "today",
    label: "Today",
    test: (todo) => daysFromToday(todo.deadline) === 0,
    emptyTitle: "Nothing due today",
    emptyHint: "Tasks due today will show up here.",
  },
  {
    id: "upcoming",
    label: "Upcoming",
    test: (todo) => daysFromToday(todo.deadline) > 0,
    emptyTitle: "Nothing upcoming",
    emptyHint: "Tasks with a future due date will show up here.",
  },
  {
    id: "past",
    label: "Past",
    test: (todo) => daysFromToday(todo.deadline) < 0,
    emptyTitle: "Nothing in the past",
    emptyHint: "Tasks due before today will show up here.",
  },
  {
    id: "active",
    label: "Active",
    test: (todo) => !todo.completed,
    emptyTitle: "All caught up",
    emptyHint: "Every task is completed. Nice work.",
  },
  {
    id: "completed",
    label: "Completed",
    test: (todo) => todo.completed,
    emptyTitle: "Nothing completed yet",
    emptyHint: "Check off a task and it will show up here.",
  },
];

export const getFilter = (id) =>
  FILTERS.find((filter) => filter.id === id) || FILTERS[0];
