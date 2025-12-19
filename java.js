let seconds = 0;
let interval = null;

const maxSeconds = 60;
const circle = document.querySelector(".progress");
const circumference = 2 * Math.PI * 100;

circle.style.strokeDasharray = circumference;

function start() {
    if (interval) return;

    interval = setInterval(() => {
        seconds++;
        if (seconds > maxSeconds) seconds = 0;

        update();
    }, 1000);
}

function stop() {
    clearInterval(interval);
    interval = null;
}

function reset() {
    stop();
    seconds = 0;
    update();
}

function update() {
    const offset = circumference - (seconds / maxSeconds) * circumference;
    circle.style.strokeDashoffset = offset;

    document.getElementById("time").innerText =
        "00:" + String(seconds).padStart(2, "0");
}
