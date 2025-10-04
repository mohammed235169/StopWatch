const clock = document.querySelector('.clock');
for (let i = 0; i < 60; i++) {
    const tick = document.createElement('div');
    tick.classList.add('tick');
    if (i % 5 !== 0) tick.classList.add('minute');
    tick.style.transform = `rotate(${i * 6}deg) translateY(-145px)`;
    clock.appendChild(tick);
}

const hourHand = document.querySelector('.hour-hand');
const minuteHand = document.querySelector('.minute-hand');
const secondHand = document.querySelector('.second-hand');


const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('stop');
const resetBtn = document.getElementById('reset');

let stopwatchInterval;
let elapsedTime = 0; 
let running = false;

function updateClock() {
    const now = new Date(elapsedTime);
    const hours = now.getUTCHours();
    const minutes = now.getUTCMinutes();
    const seconds = now.getUTCSeconds();

    const hourRotation = (hours % 12) * 30 + minutes * 0.5;
    const minuteRotation = minutes * 6 + seconds * 0.1;
    const secondRotation = seconds * 6;

    hourHand.style.transform = `rotate(${hourRotation}deg)`;
    minuteHand.style.transform = `rotate(${minuteRotation}deg)`;
    secondHand.style.transform = `rotate(${secondRotation}deg)`;

    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

startBtn.addEventListener('click', () => {
    if (!running) {
        const startTime = Date.now() - elapsedTime;
        stopwatchInterval = setInterval(() => {
            elapsedTime = Date.now() - startTime;
            updateClock();
        }, 1000);
        running = true;
    }
});

stopBtn.addEventListener('click', () => {
    clearInterval(stopwatchInterval);
    running = false;
});

resetBtn.addEventListener('click', () => {
    clearInterval(stopwatchInterval);
    elapsedTime = 0;
    running = false;
    updateClock();
});


updateClock();


