// Grab references to the HTML elements (like holding pointers to UI parts)
const problemForm = document.getElementById("problem-form");
const problemNameInput = document.getElementById("problem-name");
const problemLinkInput = document.getElementById("problem-link");
const problemDifficultySelect = document.getElementById("problem-difficulty");
const problemList = document.getElementById("problem-list");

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

  // Clear the inputs and move the cursor back to Problem Name
  problemForm.reset();
  problemNameInput.focus();
});
