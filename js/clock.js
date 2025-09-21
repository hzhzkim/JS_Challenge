const clock = document.querySelector("h1#clock");

function getTime() {
    clock.innerText = new Date().toLocaleTimeString();
}

getTime();
setInterval(getTime, 1000);
