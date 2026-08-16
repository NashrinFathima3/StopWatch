// Get elements from HTML

const minutesDisplay = document.getElementById("minutes");
const secondsDisplay = document.getElementById("seconds");
const millisecondsDisplay = document.getElementById("milliseconds");

const startButton = document.getElementById("startBtn");
const pauseButton = document.getElementById("pauseBtn");
const resetButton = document.getElementById("resetBtn");

const statusText = document.getElementById("status");


// Stopwatch variables

let minutes = 0;
let seconds = 0;
let milliseconds = 0;

let timerInterval = null;

let isRunning = false;


// Start Stopwatch

function startStopwatch() {

    // Prevent multiple timers from running
    if (isRunning) {
        return;
    }

    isRunning = true;

    statusText.textContent = "Stopwatch running...";

    timerInterval = setInterval(() => {

        milliseconds++;

        // 100 milliseconds = 1 second
        if (milliseconds >= 100) {
            milliseconds = 0;
            seconds++;
        }

        // 60 seconds = 1 minute
        if (seconds >= 60) {
            seconds = 0;
            minutes++;
        }

        updateDisplay();

    }, 10);
}


// Pause Stopwatch

function pauseStopwatch() {

    if (!isRunning) {
        return;
    }

    clearInterval(timerInterval);

    isRunning = false;

    statusText.textContent = "Paused";
}


// Reset Stopwatch

function resetStopwatch() {

    clearInterval(timerInterval);

    minutes = 0;
    seconds = 0;
    milliseconds = 0;

    isRunning = false;

    updateDisplay();

    statusText.textContent = "Ready to start";
}


// Update Display

function updateDisplay() {

    minutesDisplay.textContent = formatTime(minutes);

    secondsDisplay.textContent = formatTime(seconds);

    millisecondsDisplay.textContent = formatTime(milliseconds);
}


// Add leading zero

function formatTime(time) {

    return time < 10 ? "0" + time : time;
}


// Button Events

startButton.addEventListener("click", startStopwatch);

pauseButton.addEventListener("click", pauseStopwatch);

resetButton.addEventListener("click", resetStopwatch);