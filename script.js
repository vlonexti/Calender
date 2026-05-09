const MONTHS = [
  "JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
  "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER",
];

const WEEKDAYS = [
  "SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY",
  "THURSDAY", "FRIDAY", "SATURDAY",
];

function pad(n) {
  return n < 10 ? "0" + n : "" + n;
}

function render() {
  const now = new Date();
  document.getElementById("day").textContent = pad(now.getDate());
  document.getElementById("month").textContent = MONTHS[now.getMonth()];
  document.getElementById("weekday").textContent = WEEKDAYS[now.getDay()];
  document.getElementById("year").textContent = now.getFullYear();
}

render();
// re-render every minute so it ticks over at midnight
setInterval(render, 60 * 1000);
