# Coding Streak Tracker

A simple web app to track the coding problems you solve and how many days in a row you practice.

## Live Demo

https://dongarepayal785-wq.github.io/streak-tracker/

## Features

- **Add a problem:** Enter a problem name, a web link (`http://` or `https://`), a difficulty (`Easy`, `Medium`, or `Hard`), and a topic (`Array`, `String`, `Linked List`, `Stack`, `Queue`, `Tree`, or `Other`), then click **Add**.
- **Problem list:** Shows each problem with its topic label and color-coded difficulty badge (`Easy` green, `Medium` orange, `Hard` red). Clicking a problem name opens its link in a new tab.
- **Daily streak counter:** Counts how many days in a row you add a problem using your local date. Adding more than one problem on the same day does not double-count, and missing a day resets the streak to `0 days`.
- **Saved in your browser:** Uses `localStorage` so your problem list and streak stay there after you refresh the page. (Data is saved in your current browser only.)
- **Dark mode toggle:** Switch between light mode and dark mode with the button at the top right. Your choice is remembered after refreshing.

## Tools Used

- **HTML** (`index.html`) — page structure
- **CSS** (`style.css`) — layout, colors, and dark mode styles
- **JavaScript** (`script.js`) — adding problems, counting the streak, toggling dark mode, and saving data with `localStorage`
- **Git & GitHub** — version control and hosting
- **GitHub Pages** — live website

## How to Run It

1. Open the live link above in any web browser.
2. **Or run it on your computer:** Download or clone this repository, then double-click `index.html` to open it in your browser. No extra setup or installs needed.
