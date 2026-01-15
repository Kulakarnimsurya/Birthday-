
let count = 3;
let timerDiv = document.getElementById("timer");
let timer = document.getElementById("text");
let countDown = document.getElementById("counter");
let hpyBdy = document.getElementById("hpybdy");
let adv = document.getElementById("adv");
const interval = setInterval(() => {
    if (count > 1) {
        count--;
        timer.textContent = count;
    } else {
        clearInterval(interval);
        timerDiv.style.display = "none";
        /*adv.style.display= flex;*/
        window.location.href ="advance.html";
  
        //startCounter();
    }
}, 1000);
/*
let birthday = new Date("16-01-2026T00:00");
function startCounter() {
    let now = new Date();
    const difference = birthday - now;
alert(difference);
    let days = Math.floor(difference / (1000 * 60 * 60 * 24));
    let hours =
        Math.floor(difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60);
    let minutes = Math.floor(difference % (1000 * 60 * 60 * 24)) / (1000 * 60);
    let seconds = Math.floor(difference % (1000 * 60 * 60 * 24)) / 1000;

    document.querySelector(".days").textContent = String(days);
    document.querySelector(".hour").innerText = hours;
    document.querySelector(".minute").innerText = minutes;
    document.querySelector(".second").innerText = seconds;

    if (difference < 0) {
        clearInterval(intervalTime);
        hpybdy.style.display = "flex";
    }
}
let intervalTime = setInterval(startCounter, 1000);*/
/*
    let days = now.getDay();
    let hours = now.getHours();
    let min = now.getMinutes();
    let sec = now.getSeconds();

    let du = document.querySelector(".days");
    let hr = document.querySelector(".hour");
    let mins = document.querySelector(".minute");
    let secs = document.querySelector(".second");

    du.textContent = String(days);
    hr.textContent = String(hours).padStart(2, "0");
    mins.textContent = String(min).padStart(2, "0");
    secs.textContent = String(sec).padStart(2, "0");
}, 1000);
*/