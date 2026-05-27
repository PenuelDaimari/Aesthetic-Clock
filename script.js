const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// CLOCK
const timeEl = document.getElementById("time");
const dateEl = document.getElementById("date");
const formatBtn = document.getElementById("formatBtn");

let is24Hour = true;

function updateClock() {
  const now = new Date();

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  let ampm = "";

  if (!is24Hour) {
    ampm = hours >= 12 ? " PM" : " AM";

    hours = hours % 12;

    if (hours === 0) {
      hours = 12;
    }
  }

  hours = String(hours).padStart(2, "0");
  minutes = String(minutes).padStart(2, "0");
  seconds = String(seconds).padStart(2, "0");

  timeEl.textContent = `${hours}:${minutes}:${seconds}${ampm}`;

  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  dateEl.textContent = `${days[now.getDay()]}, ${months[now.getMonth()]} ${now.getDate()}`;
}

setInterval(updateClock, 1000);

updateClock();

formatBtn.addEventListener("click", () => {
  is24Hour = !is24Hour;

  if (is24Hour) {
    formatBtn.textContent = "Switch to 12H";
  } else {
    formatBtn.textContent = "Switch to 24H";
  }

  updateClock();
});


// STOPWATCH
const stopwatchEl = document.getElementById("stopwatch");

let swSeconds = 0;
let swInterval = null;

function updateStopwatch() {
  swSeconds++;

  let hrs = Math.floor(swSeconds / 3600);
  let mins = Math.floor((swSeconds % 3600) / 60);
  let secs = swSeconds % 60;

  hrs = String(hrs).padStart(2, "0");
  mins = String(mins).padStart(2, "0");
  secs = String(secs).padStart(2, "0");

  stopwatchEl.textContent = `${hrs}:${mins}:${secs}`;
}

document.getElementById("startSW").addEventListener("click", () => {
  if (!swInterval) {
    swInterval = setInterval(updateStopwatch, 1000);
  }
});

document.getElementById("stopSW").addEventListener("click", () => {
  clearInterval(swInterval);

  swInterval = null;
});

document.getElementById("resetSW").addEventListener("click", () => {
  clearInterval(swInterval);

  swInterval = null;

  swSeconds = 0;

  stopwatchEl.textContent = "00:00:00";
});


// TIMER
const hoursInput = document.getElementById("hoursInput");
const minutesInput = document.getElementById("minutesInput");
const secondsInput = document.getElementById("secondsInput");
const timerDisplay = document.getElementById("timerDisplay");

let timerInterval;

document.getElementById("startTimer").addEventListener("click", () => {
  let hours = Number(hoursInput.value) || 0;
  let minutes = Number(minutesInput.value) || 0;
  let seconds = Number(secondsInput.value) || 0;
  let totalSeconds = hours * 3600 + minutes * 60 + seconds;

  clearInterval(timerInterval);

  updateTimerDisplay(totalSeconds);

  timerInterval = setInterval(() => {
    totalSeconds--;

    updateTimerDisplay(totalSeconds);

    if (totalSeconds <= 0) {
      clearInterval(timerInterval);

      timerDisplay.textContent = "Done!";
    }
  }, 1000);
});

document.getElementById("resetTimer").addEventListener("click", () => {
  clearInterval(timerInterval);

  timerDisplay.textContent = "00:00:00";

  hoursInput.value = "";
  minutesInput.value = "";
  secondsInput.value = "";
});

function updateTimerDisplay(totalSeconds) {
  let hrs = Math.floor(totalSeconds / 3600);
  let mins = Math.floor((totalSeconds % 3600) / 60);
  let secs = totalSeconds % 60;

  hrs = String(hrs).padStart(2, "0");
  mins = String(mins).padStart(2, "0");
  secs = String(secs).padStart(2, "0");

  timerDisplay.textContent = `${hrs}:${mins}:${secs}`;
}