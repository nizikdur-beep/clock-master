// ==========================================================================
// 1. ANALOG & DIGITAL CLOCK LOGIC
// ==========================================================================
const hours = document.querySelector('.hours');
const minutes = document.querySelector('.minutes');
const h = document.querySelector('.h');
const m = document.querySelector('.m');
const s = document.querySelector('.s');

function clock() {
    const date = new Date();
    const second = date.getSeconds();
    const minute = date.getMinutes();
    const hour = date.getHours();

    // Pad hours and minutes with leading zero if single digit
    hours.textContent = hour < 10 ? `0${hour}` : hour;
    minutes.textContent = minute < 10 ? `0${minute}` : minute;

    // Rotate analog hands:
    // Seconds: 360 deg / 60s = 6 deg per second
    s.style.transform = `rotate(${second * 6}deg)`;
    // Minutes: 360 deg / 60m = 6 deg per minute (+ 0.1 deg per second for smooth movement)
    m.style.transform = `rotate(${minute * 6 + second * 0.1}deg)`;
    // Hours: 360 deg / 12h = 30 deg per hour (+ 0.5 deg per minute for smooth movement)
    h.style.transform = `rotate(${hour * 30 + minute * 0.5}deg)`;
}

// Start clock immediately and update every second
clock();
setInterval(clock, 1000);

// ==========================================================================
// 2. TAB SWITCHING LOGIC
// ==========================================================================
const tabsItems = [...document.querySelectorAll('.tabsItem')];
const tabsContentItems = [...document.querySelectorAll('.tabsContentItem')];

tabsItems.forEach((tab, index) => {
    tab.addEventListener('click', (event) => {
        event.preventDefault(); // Prevents jumping to top with href="#"

        // Remove active class from all tabs and contents
        tabsItems.forEach(item => item.classList.remove('active'));
        tabsContentItems.forEach(content => content.classList.remove('active'));

        // Activate selected tab and content
        tab.classList.add('active');
        tabsContentItems[index].classList.add('active');
    });
});

// ==========================================================================
// 3. STOPWATCH RECURSION LOGIC (Date() free)
// ==========================================================================
const stopwatch_hours = document.querySelector('.stopwatch__hours');
const stopwatch_minutes = document.querySelector('.stopwatch__minutes');
const stopwatch_seconds = document.querySelector('.stopwatch__seconds');
const stopwatch_btn = document.querySelector('.stopwatch__btn');
const tabsLink__span = document.querySelector('.tabsLink__span');

let stopwatchHours = 0;
let stopwatchMinutes = 0;
let stopwatchSeconds = 0;
let timerId = null;

function stopwatchLoop() {
    stopwatchSeconds++;

    if (stopwatchSeconds >= 60) {
        stopwatchSeconds = 0;
        stopwatchMinutes++;
        if (stopwatchMinutes >= 60) {
            stopwatchMinutes = 0;
            stopwatchHours++;
        }
    }

    // Update UI elements
    stopwatch_seconds.textContent = stopwatchSeconds;
    stopwatch_minutes.textContent = stopwatchMinutes;
    stopwatch_hours.textContent = stopwatchHours;

    // Recursive call via setTimeout (1-second intervals)
    timerId = setTimeout(stopwatchLoop, 1000);
}

// Handle start / stop / clear states on the single control button
stopwatch_btn.addEventListener('click', function () {
    const currentState = this.textContent.toLowerCase();

    if (currentState === 'start') {
        this.textContent = 'stop';
        tabsLink__span.classList.add('active');
        tabsLink__span.classList.remove('active_clear');
        stopwatchLoop();
    } else if (currentState === 'stop') {
        this.textContent = 'clear';
        tabsLink__span.classList.remove('active');
        tabsLink__span.classList.add('active_clear');
        clearTimeout(timerId); // Pause the stopwatch
    } else if (currentState === 'clear') {
        this.textContent = 'start';
        tabsLink__span.classList.remove('active_clear');
        
        // Reset variables
        stopwatchHours = 0;
        stopwatchMinutes = 0;
        stopwatchSeconds = 0;

        // Reset UI elements
        stopwatch_hours.textContent = 0;
        stopwatch_minutes.textContent = 0;
        stopwatch_seconds.textContent = 0;
    }
});
