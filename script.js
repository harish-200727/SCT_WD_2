let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let lapTimes = [];

// Parse & format time (HH:MM:SS.MS)
function formatTime(time) {
    let milliseconds = time % 1000;
    let totalSeconds = Math.floor(time / 1000);
    let seconds = totalSeconds % 60;
    let minutes = Math.floor(totalSeconds / 60) % 60;
    let hours = Math.floor(totalSeconds / 3600);

    return (
        String(hours).padStart(2, '0') + ":" +
        String(minutes).padStart(2, '0') + ":" +
        String(seconds).padStart(2, '0') + "." +
        String(milliseconds).padStart(3, '0')
    );
}

// Start stopwatch
function start() {
    if (timerInterval) return;

    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(() => {
        elapsedTime = Date.now() - startTime;
        document.getElementById("display").innerText = formatTime(elapsedTime);
    }, 10);
}

// Stop stopwatch
function stop() {
    clearInterval(timerInterval);
    timerInterval = null;
}

// Reset stopwatch
function reset() {
    stop();
    elapsedTime = 0;
    lapTimes = [];
    document.getElementById("display").innerText = "00:00:00.000";
    document.getElementById("laps").innerHTML = "";
}

// Record lap
function lap() {
    lapTimes.push(elapsedTime);
    displayLaps();
}

// Sort lap times
function sortLaps() {
    lapTimes.sort((a, b) => a - b);
    displayLaps();
}

// Display laps
function displayLaps() {
    const lapList = document.getElementById("laps");
    lapList.innerHTML = "";

    lapTimes.forEach((lap, index) => {
        let li = document.createElement("li");
        li.textContent = `Lap ${index + 1}: ${formatTime(lap)}`;
        lapList.appendChild(li);
    });
}
