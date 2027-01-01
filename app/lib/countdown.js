// Whole months from today in New York until a date like "2027-09-13", rounding
// up, so any part of a month still counts as one.
const newYork = new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" });

export function monthsUntil(date, now = new Date()) {
  const [year, month, day] = newYork.format(now).split("-").map(Number);
  const [toYear, toMonth, toDay] = date.split("-").map(Number);
  return Math.max(0, (toYear - year) * 12 + (toMonth - month) + (toDay > day ? 1 : 0));
}
