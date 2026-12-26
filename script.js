// Grab references to the HTML elements (like holding pointers to UI parts)
const problemForm = document.getElementById("problem-form");
const problemNameInput = document.getElementById("problem-name");
const problemLinkInput = document.getElementById("problem-link");
const problemDifficultySelect = document.getElementById("problem-difficulty");
const problemList = document.getElementById("problem-list");
const streakCounter = document.getElementById("streak-counter");

// Helper: returns a local date string like "2026-12-27"
function getLocalDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return year + "-" + month + "-" + day;
}

// Helper: returns yesterday's local date string relative to `date`
function getYesterdayString(date) {
  const yesterday = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate() - 1
  );
  return getLocalDateString(yesterday);
}

// Read saved streak info from the browser (only the counter & last date)
let streakCount = Number(localStorage.getItem("streakCount")) || 0;
let lastAddedDate = localStorage.getItem("lastAddedDate") || "";

function updateStreakDisplay() {
  const label = streakCount === 1 ? "day" : "days";
  streakCounter.textContent = "Streak: " + streakCount + " " + label;
}

// If a day was missed before opening the page, reset the streak to 0
const nowOnLoad = new Date();
const todayOnLoad = getLocalDateString(nowOnLoad);
const yesterdayOnLoad = getYesterdayString(nowOnLoad);
if (
  lastAddedDate !== "" &&
  lastAddedDate !== todayOnLoad &&
  lastAddedDate !== yesterdayOnLoad
) {
  streakCount = 0;
  lastAddedDate = "";
  localStorage.setItem("streakCount", "0");
  localStorage.removeItem("lastAddedDate");
}

// Show the current streak when the page first opens
updateStreakDisplay();

// Update the streak when a valid problem is added
function recordProblemForStreak() {
  const now = new Date();
  const today = getLocalDateString(now);
  const yesterday = getYesterdayString(now);

  if (lastAddedDate === today) {
    // Already counted today, so don't double-count
    return;
  } else if (lastAddedDate === yesterday) {
    // Added yesterday too: extend the streak by 1 day
    streakCount = streakCount + 1;
  } else {
    // First problem ever, or missed at least one day: start at 1
    streakCount = 1;
  }

  lastAddedDate = today;
  localStorage.setItem("streakCount", String(streakCount));
  localStorage.setItem("lastAddedDate", lastAddedDate);
  updateStreakDisplay();
}

// Run this function whenever the form is submitted (click Add or press Enter)
problemForm.addEventListener("submit", function (event) {
  // Stop the browser's default behavior of reloading the page on form submit
  event.preventDefault();

  // Read the values the user entered (similar to reading input with cin in C++)
  const name = problemNameInput.value.trim();
  const link = problemLinkInput.value.trim();
  const difficulty = problemDifficultySelect.value;

  // Simple guard: do nothing if either field is empty
  if (name === "" || link === "") {
    return;
  }

  // Only allow normal web links (http:// or https://)
  if (!link.startsWith("http://") && !link.startsWith("https://")) {
    alert("Please enter a link starting with http:// or https://");
    return;
  }

  // Create a new list item: <li>
  const listItem = document.createElement("li");

  // Create a clickable link inside the row: <a href="..." target="_blank">name</a>
  const linkElement = document.createElement("a");
  linkElement.href = link;
  linkElement.textContent = name;
  linkElement.target = "_blank";
  linkElement.rel = "noopener noreferrer";

  // Create the difficulty label: <span class="difficulty easy">Easy</span>
  const difficultyBadge = document.createElement("span");
  difficultyBadge.textContent = difficulty;
  difficultyBadge.className = "difficulty " + difficulty.toLowerCase();

  // Put the link and difficulty label inside the <li>
  listItem.appendChild(linkElement);
  listItem.appendChild(difficultyBadge);

  // Add the completed <li> to the <ul> on the page
  problemList.appendChild(listItem);

  // Update the daily streak counter
  recordProblemForStreak();

  // Clear the inputs and move the cursor back to Problem Name
  problemForm.reset();
  problemNameInput.focus();
});
