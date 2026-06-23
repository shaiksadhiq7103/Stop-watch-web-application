// Variable Declarations
let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let lapCount = 0;

// DOM Elements
const minutesDisplay = document.getElementById('minutes');
const secondsDisplay = document.getElementById('seconds');
const millisecondsDisplay = document.getElementById('milliseconds');

const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const lapBtn = document.getElementById('lapBtn');
const resetBtn = document.getElementById('resetBtn');
const lapsList = document.getElementById('lapsList');

// Helper function to format digits with leading zeros
function formatTime(unit, digits = 2) {
    return unit.toString().padStart(digits, '0');
}

// Function triggered at every interval milestone
function updateTime() {
    elapsedTime = Date.now() - startTime;

    // Time calculations
    const min = Math.floor((elapsedTime % 3600000) / 60000);
    const sec = Math.floor((elapsedTime % 60000) / 1000);
    const ms = Math.floor((elapsedTime % 1000) / 10); // Extracting 2-digit MS

    // Updating DOM elements
    minutesDisplay.textContent = formatTime(min);
    secondsDisplay.textContent = formatTime(sec);
    millisecondsDisplay.textContent = formatTime(ms);
}

// Action Handlers
function startTimer() {
    // Offset standard start sequence with previously accrued context if paused
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(updateTime, 10);

    // Dynamic state handling for button accessibility
    startBtn.disabled = true;
    pauseBtn.disabled = false;
    lapBtn.disabled = false;
}

function pauseTimer() {
    clearInterval(timerInterval);
    
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    lapBtn.disabled = true;
}

function recordLap() {
    lapCount++;
    
    // Grabbing current formatted numbers directly from DOM display
    const currentLapTime = `${minutesDisplay.textContent}:${secondsDisplay.textContent}.${millisecondsDisplay.textContent}`;
    
    // Creating elements natively
    const li = document.createElement('li');
    li.innerHTML = `
        <span class="lap-number">Lap ${formatTime(lapCount)}</span>
        <span class="lap-time">${currentLapTime}</span>
    `;
    
    // Prepend ensures the newest lap pops up on top of the list
    lapsList.prepend(li);
}

function resetTimer() {
    clearInterval(timerInterval);
    
    // Wipe tracking matrices clean
    elapsedTime = 0;
    lapCount = 0;
    
    // Fall back to baseline view architecture
    minutesDisplay.textContent = '00';
    secondsDisplay.textContent = '00';
    millisecondsDisplay.textContent = '00';
    lapsList.innerHTML = '';

    startBtn.disabled = false;
    pauseBtn.disabled = true;
    lapBtn.disabled = true;
}

// Registering Context Event Listeners
startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
lapBtn.addEventListener('click', recordLap);
resetBtn.addEventListener('click', resetTimer);