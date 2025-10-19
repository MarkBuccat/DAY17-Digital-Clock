let clock = document.querySelector("#clock");

function updateClock() {
    let now = new Date();
    let hours = String(now.getHours()).padStart(2, '0');
    let minutes = String(now.getMinutes()).padStart(2, '0');
    let seconds = String(now.getSeconds()).padStart(2, '0');

    let time = `${hours}:${minutes}:${seconds}`;
    clock.textContent = time;
}

setInterval(updateClock, 1000);