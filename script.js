/* =========================================================
   script.js - all the JavaScript for the website
   There are only three small features here, so the file is
   easy to read and explain.
   ========================================================= */

/* ---------- 1. Show the current year in the footer ---------- */
var yearSpan = document.getElementById("year");

if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

/* ---------- 2. Welcome message button (Home page only) ---------- */
var helloButton = document.getElementById("helloButton");

if (helloButton) {
  helloButton.onclick = function () {
    alert("Hello and welcome! Thank you for visiting my portfolio.");
  };
}

/* ---------- 3. Light / Dark mode ---------- */
var modeButton = document.getElementById("modeButton");

/* If dark mode was chosen earlier, apply it when the page loads. */
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

/* This function changes the button text to match the current mode. */
function updateModeButton() {
  if (document.body.classList.contains("dark")) {
    modeButton.textContent = "Light Mode";
  } else {
    modeButton.textContent = "Dark Mode";
  }
}

if (modeButton) {
  /* Show the correct label when the page first opens. */
  updateModeButton();

  /* Switch modes when the button is clicked. */
  modeButton.onclick = function () {
    document.body.classList.toggle("dark");

    /* Remember the choice so other pages use the same mode. */
    if (document.body.classList.contains("dark")) {
      localStorage.setItem("theme", "dark");
    } else {
      localStorage.setItem("theme", "light");
    }

    updateModeButton();
  };
}
