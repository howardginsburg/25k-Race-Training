const weeks = [
  { phase: "Foundation", focus: "Settle into the weekly rhythm. Keep every session comfortable.", easy: 30, climb: [20, 25], distance: "4-5 mi", elevation: "500-800 ft", type: "foundation" },
  { phase: "Foundation", focus: "Add a little time to the easy session and long outing.", easy: 35, climb: [25, 30], distance: "5-6 mi", elevation: "700-1,000 ft", type: "foundation" },
  { phase: "Foundation", focus: "Build gently; keep hills and jog intervals relaxed.", easy: 40, climb: [30, 35], distance: "6 mi", elevation: "1,000-1,400 ft", type: "foundation" },
  { phase: "Recovery", focus: "Cut back and absorb the first three weeks.", easy: 30, climb: [20, 25], distance: "4-5 mi", elevation: "500-800 ft", type: "recovery" },
  { phase: "Build", focus: "Resume the gradual build after the recovery week.", easy: 35, climb: [30, 35], distance: "6-7 mi", elevation: "1,200-1,600 ft", type: "build" },
  { phase: "Build", focus: "Extend time on feet; keep the climb steady, not hard.", easy: 40, climb: [35, 40], distance: "7-8 mi", elevation: "1,500-2,000 ft", type: "build" },
  { phase: "Build", focus: "Reach the first longer outing, then prioritize recovery.", easy: 45, climb: [40, 45], distance: "8-9 mi", elevation: "1,800-2,200 ft", type: "build" },
  { phase: "Recovery", focus: "Reduce the long outing and climbing; arrive fresh for the next block.", easy: 35, climb: [25, 30], distance: "6-7 mi", elevation: "1,000-1,500 ft", type: "recovery" },
  { phase: "Climbing", focus: "Begin the more specific climbing block. Keep the long day easy.", easy: 40, climb: [40, 45], distance: "8-9 mi", elevation: "2,000-2,500 ft", type: "build" },
  { phase: "Climbing", focus: "Add a little more climbing and time on feet if recovery is good.", easy: 45, climb: [45, 50], distance: "9-10 mi", elevation: "2,500-3,000 ft", type: "build" },
  { phase: "Climbing", focus: "A strong but easy long outing; hike steep climbs and control descents.", easy: 45, climb: [50, 55], distance: "10 mi", elevation: "3,000-3,500 ft", type: "build" },
  { phase: "Recovery", focus: "Cut back for recovery before the race-specific weeks.", easy: 35, climb: [30, 35], distance: "7-8 mi", elevation: "1,800-2,500 ft", type: "recovery" },
  { phase: "Specificity", focus: "Use trail terrain when weather and conditions allow; practice steady pacing.", easy: 45, climb: [45, 55], distance: "10-11 mi", elevation: "3,000-3,500 ft", type: "build" },
  { phase: "Specificity", focus: "Practice fueling and equipment on the long outing if it lasts over 90 minutes.", easy: 45, climb: [50, 60], distance: "11-12 mi", elevation: "3,500-4,000 ft", type: "build" },
  { phase: "Absorb", focus: "Ease back a little to carry the work forward without accumulating fatigue.", easy: 40, climb: [40, 45], distance: "8-10 mi", elevation: "2,500-3,000 ft", type: "recovery" },
  { phase: "Peak", focus: "Peak long outing. Keep the other sessions controlled; this is not a race simulation.", easy: 35, climb: [35, 45], distance: "11-13 mi", elevation: "3,500-4,500 ft", type: "peak" },
  { phase: "Taper", focus: "Reduce volume, keep movement easy, and arrive rested.", easy: 25, climb: [25, 35], distance: "6-8 mi", elevation: "1,500-2,500 ft", type: "peak" },
  { phase: "Race week", focus: "Fresh legs first. The race is Saturday, April 17.", easy: 0, climb: [0, 0], distance: "25K RACE", elevation: "about 5,000 ft", type: "race" }
];

const startDate = new Date(Date.UTC(2026, 11, 14));
const select = document.getElementById("week-select");
const cards = document.getElementById("day-cards");
const progression = document.getElementById("progression-grid");
let selectedWeek = 1;

function weekStart(number) {
  return new Date(startDate.getTime() + (number - 1) * 7 * 24 * 60 * 60 * 1000);
}

function formatDate(date, options) {
  return new Intl.DateTimeFormat("en-US", { timeZone: "UTC", ...options }).format(date);
}

function dateRange(number) {
  const first = weekStart(number);
  const last = new Date(first.getTime() + 6 * 24 * 60 * 60 * 1000);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const startLabel = `${months[first.getUTCMonth()]} ${first.getUTCDate()}`;
  const endLabel = `${months[last.getUTCMonth()]} ${last.getUTCDate()}`;
  if (first.getUTCMonth() === last.getUTCMonth()) return `${startLabel}-${last.getUTCDate()}, ${last.getUTCFullYear()}`;
  return `${startLabel} - ${endLabel}, ${last.getUTCFullYear()}`;
}

function setsForWeek(number) {
  if (number === 18) return { main: 0, accessory: 0, note: "No gym strength this week." };
  if (number === 17) return { main: 1, accessory: 1, note: "One light set per movement; stop well before fatigue." };
  if ([4, 8, 12, 15, 16].includes(number)) return { main: 2, accessory: 2, note: "Two controlled sets; keep 2-3 reps in reserve." };
  if (number <= 2) return { main: 2, accessory: 2, note: "Two sets; learn the movements and finish fresh." };
  return { main: 3, accessory: 2, note: "Three sets on the first two lifts; two sets on the rest." };
}

function strengthItems(kind, sets) {
  if (kind === "A") {
    return [
      `${sets.main} x 6-10 - Squat or leg press`,
      `${sets.main} x 6-8 each side - Step-up or reverse lunge`,
      `${sets.accessory} x 10-15 - Standing calf raise`,
      `${sets.accessory} x 8-12 - Seated row or lat pulldown`,
      `${sets.accessory} x 8-12 each side - Pallof press`
    ];
  }
  return [
    `${sets.main} x 6-10 - Romanian deadlift`,
    `${sets.accessory} x 6-8 each side - Low, controlled step-down`,
    `${sets.accessory} x 8-12 - Hamstring curl`,
    `${sets.accessory} x 8-12 - Chest press`,
    `${sets.accessory} x 8-10 each side - Dead bug`
  ];
}

function strengthDose(sets) {
  if (sets.main === 1) return "1 light set per movement";
  if (sets.main === sets.accessory) return `${sets.main} sets per movement`;
  return `${sets.main} main sets · ${sets.accessory} accessory sets`;
}

function makeDay(day, title, kicker, dose, items, className = "training") {
  const date = weekStart(selectedWeek);
  date.setUTCDate(date.getUTCDate() + day.offset);
  const list = items.length
    ? `<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`
    : `<p class="rest-copy">${day.rest}</p>`;
  return `<article class="day-card ${className}">
    <div class="day-card-header"><span class="day-name">${day.name}</span><span class="day-date">${formatDate(date, { month: "short", day: "numeric" })}</span></div>
    <p class="day-kicker">${kicker}</p><h3>${title}</h3>
    ${dose ? `<span class="day-dose">${dose}</span>` : ""}
    ${list}
  </article>`;
}

function normalDays(week) {
  const sets = setsForWeek(selectedWeek);
  const climbTotal = week.climb[0] === week.climb[1] ? `${week.climb[0]} min` : `${week.climb[0]}-${week.climb[1]} min`;
  const climbWarm = Math.min(5, Math.floor(week.climb[0] / 4));
  const climbMainMin = Math.max(0, week.climb[0] - climbWarm * 2);
  const climbMainMax = Math.max(0, week.climb[1] - climbWarm * 2);
  const climbMain = climbMainMin === climbMainMax ? `${climbMainMin}` : `${climbMainMin}-${climbMainMax}`;
  const days = [
    { name: "Monday", offset: 0 },
    { name: "Tuesday", offset: 1 },
    { name: "Wednesday", offset: 2 },
    { name: "Thursday", offset: 3, rest: "Rest day. Optional 5-10 minutes of gentle band work or stretching if you feel fresh." },
    { name: "Friday", offset: 4 },
    { name: "Saturday", offset: 5, rest: "Full rest. Easy everyday movement is fine; don't make up a missed workout." },
    { name: "Sunday", offset: 6 }
  ];
  return [
    makeDay(days[0], "Gym A: squat + step", "Strength · 35-45 min", strengthDose(sets), [
      "Warm up 5-8 min with easy cardio and rehearsal reps.",
      ...strengthItems("A", sets),
      sets.note,
      "Leave 2-3 good reps in reserve; no sets to failure."
    ]),
    makeDay(days[1], "Easy walk / run", "Aerobic · conversational", `${week.easy} min`, [
      "Brisk walk or comfortable walk-run on easy terrain.",
      "Keep effort easy enough to speak in full sentences.",
      "If running doesn't feel comfortable, walk briskly for the full session."
    ]),
    makeDay(days[2], "Steady climb", "Uphill · controlled effort", climbTotal, [
      `Use the StairMaster or treadmill incline. Warm up ${climbWarm} min, climb steadily for ${climbMain} min, then cool down ${climbWarm} min.`,
      "No hard intervals. Keep posture relaxed and effort repeatable."
    ]),
    makeDay(days[3], "Recover", "Rest · reset", "", [], "No workout required. Optional gentle rope stretching or light band mobility; stop if anything hurts.", "rest-day"),
    makeDay(days[4], "Gym B: hinge + control", "Strength · 35-45 min", strengthDose(sets), [
      "Warm up 5-8 min with easy cardio and rehearsal reps.",
      ...strengthItems("B", sets),
      sets.note,
      "Use a stable low step. Keep this session moderate for Sunday's outing."
    ]),
    makeDay(days[5], "Rest", "Recover · recharge", "", [], "Full rest. Get ready for the long outing; don't add missed training here.", "rest-day"),
    makeDay(days[6], "Long hike / run", "Endurance · easy effort", `${week.distance} · ${week.elevation}`, [
      "Use trails when weather and conditions permit; otherwise choose a safe, comfortable route.",
      "Hike steep climbs, jog only comfortable sections, and descend with control.",
      "For outings over 90 minutes, practice the food and fluids planned for race day."
    ], "long-day")
  ];
}

function raceWeekDays() {
  const days = [
    { name: "Monday", offset: 0 },
    { name: "Tuesday", offset: 1, rest: "Rest. Keep the day relaxed and prepare any race gear." },
    { name: "Wednesday", offset: 2 },
    { name: "Thursday", offset: 3, rest: "Rest. Gentle mobility only if it feels good." },
    { name: "Friday", offset: 4, rest: "Full rest. Prepare gear, food, and travel; no strength or climbing." },
    { name: "Saturday", offset: 5 },
    { name: "Sunday", offset: 6 }
  ];
  return [
    makeDay(days[0], "Easy walk", "Freshen up", "15-20 min", ["Easy pace; finish feeling fresh.", "No strength training."]),
    makeDay(days[1], "Rest", "Recover", "", [], days[1].rest, "rest-day"),
    makeDay(days[2], "Optional shakeout", "Keep it easy", "10-15 min", ["Easy walk or very relaxed jog only if that is familiar.", "Skip it if tired or if the race is less than 3 days away."]),
    makeDay(days[3], "Rest", "Save your legs", "", [], days[3].rest, "rest-day"),
    makeDay(days[4], "Race prep", "Rest", "", [], days[4].rest, "rest-day"),
    makeDay(days[5], "Race day", "Saturday · April 17", "25K · about 5,000 ft", ["Start conservatively; hike the steep climbs.", "Use the food and fluids practiced on long outings.", "Enjoy the trail and finish strong."], "race-day"),
    makeDay(days[6], "Recover", "Easy does it", "", [], "Rest, or take a gentle 10-20 minute walk if it feels comfortable.", "rest-day")
  ];
}

function renderWeek(number) {
  selectedWeek = Math.min(18, Math.max(1, number));
  const week = weeks[selectedWeek - 1];
  const percentage = Math.round((selectedWeek / 18) * 100);
  document.getElementById("week-phase").textContent = week.phase.toUpperCase();
  document.getElementById("week-dates").textContent = dateRange(selectedWeek);
  document.getElementById("week-number").textContent = `WEEK ${selectedWeek} OF 18`;
  document.getElementById("progress-value").textContent = `${percentage}%`;
  document.getElementById("progress-track").setAttribute("aria-valuenow", String(selectedWeek));
  document.getElementById("progress-bar").style.width = `${percentage}%`;
  document.getElementById("week-focus").textContent = week.focus;
  cards.innerHTML = (selectedWeek === 18 ? raceWeekDays() : normalDays(week)).join("");
  select.value = String(selectedWeek);
  document.querySelectorAll(".week-tile").forEach((tile) => {
    tile.setAttribute("aria-current", tile.dataset.week === String(selectedWeek) ? "true" : "false");
  });
}

weeks.forEach((week, index) => {
  const number = index + 1;
  const start = weekStart(number);
  const option = document.createElement("option");
  option.value = String(number);
  option.textContent = `Week ${number} - ${dateRange(number)}`;
  select.append(option);

  const tile = document.createElement("button");
  tile.className = `week-tile ${week.type}`;
  tile.type = "button";
  tile.dataset.week = String(number);
  tile.setAttribute("aria-label", `Week ${number}, ${week.phase}, ${week.distance}, ${week.elevation}`);
  tile.innerHTML = `<span class="tile-top"><span>W${String(number).padStart(2, "0")}</span><i class="tile-phase"></i></span>
    <span class="tile-date">${formatDate(start, { month: "short", day: "numeric" })}</span>
    <span class="tile-distance">${week.distance}</span>`;
  tile.addEventListener("click", () => renderWeek(number));
  progression.append(tile);
});

select.addEventListener("change", () => renderWeek(Number(select.value)));
document.getElementById("week-prev").addEventListener("click", () => renderWeek(selectedWeek - 1));
document.getElementById("week-next").addEventListener("click", () => renderWeek(selectedWeek + 1));
document.getElementById("print-button").addEventListener("click", () => window.print());
renderWeek(1);
