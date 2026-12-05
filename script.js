const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");
const ampmElement = document.getElementById("ampm");
const dateElement = document.getElementById("date");
const toggleButton = document.getElementById("formatToggle");

const hourHand = document.getElementById("hourHand");
const minuteHand = document.getElementById("minuteHand");
const secondHand = document.getElementById("secondHand");

let is24Hour = false;

function updateClock() {

    const now = new Date();

    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    const ampm = hours >= 12 ? "PM" : "AM";

    // Convert time into 12-hour format
    let displayHours = hours;

    if (!is24Hour) {
        displayHours = hours % 12 || 12;
    }

    hoursElement.textContent = String(displayHours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");

    // Show AM/PM only in 12-hour format
    ampmElement.textContent = is24Hour ? "" : ampm;

    // Display current date
    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    dateElement.textContent = now.toLocaleDateString("en-IN", options);

    // Analog clock movement
    const secondRotation = seconds * 6;
    const minuteRotation = minutes * 6 + seconds * 0.1;
    const hourRotation = (hours % 12) * 30 + minutes * 0.5;

    secondHand.style.transform = `translateX(-50%) rotate(${secondRotation}deg)`;
    minuteHand.style.transform = `translateX(-50%) rotate(${minuteRotation}deg)`;
    hourHand.style.transform = `translateX(-50%) rotate(${hourRotation}deg)`;
}

// Toggle between 12-hour and 24-hour formats
toggleButton.addEventListener("click", function () {

    is24Hour = !is24Hour;

    toggleButton.textContent = is24Hour ? "24 HOUR" : "12 HOUR";

    updateClock();
});

// Update clock every second
updateClock();
setInterval(updateClock, 1000);