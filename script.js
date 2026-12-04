
/* =========================================
   SMART CAMPUS DASHBOARD
   JavaScript - Theme & Interactions
========================================= */


/* =========================================
   1. GET HTML ELEMENTS
========================================= */

const themeToggle = document.getElementById("themeToggle");

const themeIcon = document.getElementById("themeIcon");

const themeText = document.getElementById("themeText");

const body = document.body;


/* =========================================
   2. SYSTEM THEME DETECTION
========================================= */

const systemTheme = window.matchMedia(
    "(prefers-color-scheme: dark)"
);


/* =========================================
   3. APPLY THEME
========================================= */

function applyTheme(theme) {

    // Update body theme attribute
    body.setAttribute("data-theme", theme);

    // Check dark mode
    const isDark = theme === "dark";


    // Update theme button icon
    themeIcon.textContent = isDark ? "☀️" : "🌙";


    // Update theme button text
    themeText.textContent = isDark ? "Light Mode" : "Dark Mode";


    // Update accessibility label
    themeToggle.setAttribute(
        "aria-label",
        isDark
            ? "Switch to light mode"
            : "Switch to dark mode"
    );


    // Update accessibility pressed state
    themeToggle.setAttribute(
        "aria-pressed",
        String(isDark)
    );


    // Update browser color scheme
    document.documentElement.style.colorScheme =
        isDark ? "dark" : "light";

}


/* =========================================
   4. LOAD SAVED THEME
========================================= */

const savedTheme = localStorage.getItem("campusTheme");


// Use saved theme if available.
// Otherwise use the operating system preference.

const initialTheme =
    savedTheme === "dark" || savedTheme === "light"
        ? savedTheme
        : systemTheme.matches
            ? "dark"
            : "light";


// Apply initial theme
applyTheme(initialTheme);


/* =========================================
   5. THEME TOGGLE BUTTON
========================================= */

themeToggle.addEventListener("click", function () {

    // Get current theme
    const currentTheme = body.getAttribute("data-theme");


    // Switch theme
    const newTheme =
        currentTheme === "light"
            ? "dark"
            : "light";


    // Apply new theme
    applyTheme(newTheme);


    // Save selected theme
    localStorage.setItem("campusTheme", newTheme);


    console.log("Theme changed to:", newTheme);

});


/* =========================================
   6. ACTIVE NAVIGATION LINK
========================================= */

const navLinks = document.querySelectorAll(".navbar a");


navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        // Remove active class from all links
        navLinks.forEach(function (item) {

            item.classList.remove("active");

        });


        // Highlight clicked navigation link
        this.classList.add("active");

    });

});


/* =========================================
   7. DASHBOARD CARD INTERACTION
========================================= */

const dashboardCards = document.querySelectorAll(
    ".dashboard-card"
);


dashboardCards.forEach(function (card) {

    card.addEventListener("click", function (event) {

        // Allow actual links to work normally
        if (event.target.closest("a")) {
            return;
        }


        // Get selected card heading
        const cardTitle = card.querySelector("h3").textContent;


        // Display selected card in console
        console.log("Selected Card:", cardTitle);

    });

});


/* =========================================
   8. SYSTEM THEME CHANGE DETECTION
========================================= */

// Follow system theme changes only when
// the user has not manually saved a preference.

systemTheme.addEventListener("change", function (event) {

    const currentSavedTheme =
        localStorage.getItem("campusTheme");

    if (currentSavedTheme !== "dark" &&
        currentSavedTheme !== "light") {

        const newTheme = event.matches ? "dark" : "light";

        applyTheme(newTheme);

        console.log("System theme changed:", newTheme);

    }

});


/* =========================================
   9. WELCOME MESSAGE
========================================= */

console.log("Welcome to Smart Campus Dashboard!");

console.log("Current Theme:", initialTheme);

console.log("Total Dashboard Cards:", dashboardCards.length);

console.log("Smart Campus Dashboard loaded successfully!");

/* =========================================
   END OF JAVASCRIPT
========================================= */
