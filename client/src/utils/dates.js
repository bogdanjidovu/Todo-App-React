import dayjs from "dayjs";

// Deadlines are stored as local calendar days ("YYYY-MM-DD").
export const todayKey = () => dayjs().format("YYYY-MM-DD");

// Accepts anything dayjs can parse, including the full ISO timestamps
// that older versions of the app saved. Falls back to today.
export const toDateKey = (value) => {
  const date = dayjs(value);
  return date.isValid() ? date.format("YYYY-MM-DD") : todayKey();
};

// Whole days between today and the given day: 0 = today, negative = past.
// Rounded so daylight-saving shifts (23h / 25h days) don't skew the result.
export const daysFromToday = (dateKey) =>
  Math.round(
    dayjs(dateKey).startOf("day").diff(dayjs().startOf("day"), "day", true)
  );

export const formatDue = (dateKey) => {
  const diff = daysFromToday(dateKey);
  if (diff === 0) return "Today";
  if (diff === 1) return "Tomorrow";
  if (diff === -1) return "Yesterday";

  const date = dayjs(dateKey);
  return date.format(date.isSame(dayjs(), "year") ? "D MMM" : "D MMM YYYY");
};
