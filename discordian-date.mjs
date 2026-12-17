#!/usr/bin/env node
// Discordian date (Principia Discordia / POEE calendar).
// No dependencies. Usage:
//   node discordian-date.mjs        -> "Setting Orange, Aftermath 57, 3192 YOLD"
//   node discordian-date.mjs year   -> "3192 YOLD"
//   node discordian-date.mjs season -> "Aftermath 57"

const SEASONS = ["Chaos", "Discord", "Confusion", "Bureaucracy", "Aftermath"];
const DAYS = ["Sweetmorn", "Boomtime", "Pungenday", "Prickle-Prickle", "Setting Orange"];
const SEASON_LEN = 73;

function isLeapYear(y) {
  return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
}

function discordian(date = new Date()) {
  const y = date.getFullYear();
  const m = date.getMonth();
  const d = date.getDate();
  const yold = y + 1166;
  const leap = isLeapYear(y);

  const start = new Date(y, 0, 1);
  const doy = Math.round((new Date(y, m, d) - start) / 86400000) + 1;

  // St. Tib's Day: Feb 29 in leap years sits outside the seasons.
  if (leap && m === 1 && d === 29) {
    return { holyday: true, weekday: "St. Tib's Day", season: null, day: null, yold };
  }

  // In leap years, days after Feb 28 shift by one because St. Tib's Day is not counted.
  let ordinal = doy;
  if (leap && doy > 59) ordinal -= 1;

  const seasonIndex = Math.floor((ordinal - 1) / SEASON_LEN);
  const day = ((ordinal - 1) % SEASON_LEN) + 1;
  // The 5-day week restarts on Jan 1 and does not count St. Tib's Day.
  const weekday = DAYS[(ordinal - 1) % 5];

  return {
    holyday: false,
    weekday,
    season: SEASONS[seasonIndex],
    seasonIndex,
    day,
    yold
  };
}

function format(date = new Date()) {
  const x = discordian(date);
  if (x.holyday) return `St. Tib's Day, ${x.yold} YOLD`;
  return `${x.weekday}, ${x.season} ${x.day}, ${x.yold} YOLD`;
}

function formatSeason(date = new Date()) {
  const x = discordian(date);
  if (x.holyday) return "St. Tib's Day";
  return `${x.season} ${x.day}`;
}

function formatYear(date = new Date()) {
  return `${discordian(date).yold} YOLD`;
}

const arg = (process.argv[2] || "").toLowerCase();
if (arg === "year") console.log(formatYear());
else if (arg === "season") console.log(formatSeason());
else console.log(format());
