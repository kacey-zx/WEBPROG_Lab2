const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("show");

    if (navLinks.classList.contains("show")) {
        menuToggle.textContent = "✕";
        menuToggle.setAttribute("aria-expanded", "true");
    } else {
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    }

});


// CLOSE MENU AFTER CLICKING A LINK

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("show");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// THREE-DAY EVENT SCHEDULE TABS

const tabButtons = document.querySelectorAll(".tab-button");
const scheduleRows = document.querySelectorAll("#scheduleBody tr");

tabButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Remove active class from all buttons
        tabButtons.forEach(function (tab) {
            tab.classList.remove("active");
        });

        // Activate selected button
        button.classList.add("active");

        // Get selected day
        const selectedDay = button.getAttribute("data-day");

        // Display only the selected day's activities
        scheduleRows.forEach(function (row) {

            if (row.getAttribute("data-day") === selectedDay) {
                row.hidden = false;
            } else {
                row.hidden = true;
            }

        });

    });

});


// EVENT COUNTDOWN

const eventDate = new Date("December 2, 2026 08:00:00").getTime();

function updateCountdown() {

    const now = new Date().getTime();

    const distance = eventDate - now;

    const countdown = document.getElementById("countdown");

    // Check if event date has already passed
    if (distance < 0) {

        countdown.innerHTML = `
            <div class="countdown-box event-ended">
                <span>DONE!</span>
                <small>EVENT DATE PASSED</small>
            </div>
        `;

        return;
    }

    // Calculate remaining time
    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) /
        1000
    );

    // Display countdown
    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");

}

// Update immediately and every second
updateCountdown();

setInterval(updateCountdown, 1000);


// RESPONSIVE IMAGE MAP

window.addEventListener("load", function () {

    if (typeof imageMapResize === "function") {
        imageMapResize();
    }

});


// NAVIGATION ACCESSIBILITY

menuToggle.setAttribute("aria-expanded", "false");
