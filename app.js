const startBtn = document.querySelector(".btn-start");
const resetBtn = document.querySelector(".btn-reset");
const minutesDisplay = document.querySelector(".minutes");
const secondsDisplay = document.querySelector(".seconds");
const statusText = document.querySelector(".status");

let interval;
let isRunning = false;

function startTimer() {
  if (!isRunning) {
    isRunning = true;
    startBtn.textContent = "Pause";
    statusText.textContent = "Focus time! 💻";

    let totalSeconds =
      Number(minutesDisplay.textContent) * 60 +
      Number(secondsDisplay.textContent);

    interval = setInterval(() => {
      totalSeconds--;

      let minutes = Math.floor(totalSeconds / 60);
      let seconds = totalSeconds % 60;

      minutesDisplay.textContent = minutes;
      secondsDisplay.textContent =
        seconds < 10 ? "0" + seconds : seconds;

      if (totalSeconds <= 0) {
        clearInterval(interval);
        isRunning = false;
        startBtn.textContent = "Start";
        statusText.textContent = "Time's up! Take a break ☕";
      }
    }, 1000);
  } else {
    clearInterval(interval);
    isRunning = false;
    startBtn.textContent = "Resume";
    statusText.textContent = "Paused ⏸️";
  }
}

function resetTimer() {
  clearInterval(interval);
  isRunning = false;

  minutesDisplay.textContent = "25";
  secondsDisplay.textContent = "00";
  startBtn.textContent = "Start";
  statusText.textContent = "Ready to focus?";
}

startBtn.addEventListener("click", startTimer);
resetBtn.addEventListener("click", resetTimer);