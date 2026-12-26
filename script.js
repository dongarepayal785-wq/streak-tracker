// Grab references to the HTML elements (like holding pointers to UI parts)
const problemForm = document.getElementById("problem-form");
const problemNameInput = document.getElementById("problem-name");
const problemLinkInput = document.getElementById("problem-link");
const problemDifficultySelect = document.getElementById("problem-difficulty");
const problemTopicSelect = document.getElementById("problem-topic");
const problemList = document.getElementById("problem-list");
const streakCounter = document.getElementById("streak-counter");
const themeToggle = document.getElementById("theme-toggle");

// Apply saved theme choice when the page opens ("dark" or "light")
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "Light Mode";
}

// Switch between light and dark mode when the button is clicked
themeToggle.addEventListener("click", function () {
  const isDark = document.body.classList.toggle("dark");
  themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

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

// Helper: draw one problem object as a row inside the <ul> list
function renderProblem(problem) {
  const listItem = document.createElement("li");

  // Create a clickable link inside the row: <a href="..." target="_blank">name</a>
  const linkElement = document.createElement("a");
  if (
    problem.link &&
    (problem.link.startsWith("http://") || problem.link.startsWith("https://"))
  ) {
    linkElement.href = problem.link;
  }
  linkElement.textContent = problem.name;
  linkElement.target = "_blank";
  linkElement.rel = "noopener noreferrer";

  // Create a container for the topic and difficulty badges
  const badges = document.createElement("span");
  badges.className = "badges";

  // Create the topic label if one is saved (older entries without topic still show)
  if (problem.topic) {
    const topicBadge = document.createElement("span");
    topicBadge.textContent = problem.topic;
    topicBadge.className = "topic";
    badges.appendChild(topicBadge);
  }

  // Create the difficulty label: <span class="difficulty easy">Easy</span>
  const difficulty = problem.difficulty || "Easy";
  const difficultyBadge = document.createElement("span");
  difficultyBadge.textContent = difficulty;
  difficultyBadge.className = "difficulty " + difficulty.toLowerCase();
  badges.appendChild(difficultyBadge);

  // Put the link and badges inside the <li>
  listItem.appendChild(linkElement);
  listItem.appendChild(badges);

  // Add the completed <li> to the <ul> on the page
  problemList.appendChild(listItem);
}

// Load saved problems from the browser (like a vector<Problem> loaded from a file)
let problems = [];
try {
  const saved = JSON.parse(localStorage.getItem("problems"));
  if (Array.isArray(saved)) {
    problems = saved;
  }
} catch (error) {
  problems = [];
}

// Show all previously saved problems when the page opens
for (let i = 0; i < problems.length; i++) {
  renderProblem(problems[i]);
}

// Run this function whenever the form is submitted (click Add or press Enter)
problemForm.addEventListener("submit", function (event) {
  // Stop the browser's default behavior of reloading the page on form submit
  event.preventDefault();

  // Read the values the user entered (similar to reading input with cin in C++)
  const name = problemNameInput.value.trim();
  const link = problemLinkInput.value.trim();
  const difficulty = problemDifficultySelect.value;
  const topic = problemTopicSelect.value;

  // Simple guard: do nothing if either field is empty
  if (name === "" || link === "") {
    return;
  }

  // Only allow normal web links (http:// or https://)
  if (!link.startsWith("http://") && !link.startsWith("https://")) {
    alert("Please enter a link starting with http:// or https://");
    return;
  }

  // Bundle this problem's fields into one object (similar to a struct in C++)
  const newProblem = {
    name: name,
    link: link,
    difficulty: difficulty,
    topic: topic
  };

  // Show the new problem on the page
  renderProblem(newProblem);

  // Add it to the array (like push_back in C++) and save the list in localStorage
  problems.push(newProblem);
  localStorage.setItem("problems", JSON.stringify(problems));

  // Update the daily streak counter
  recordProblemForStreak();

  // Clear the inputs and move the cursor back to Problem Name
  problemForm.reset();
  problemNameInput.focus();
});
