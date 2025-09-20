const ball= document.getElementById('rollingBall');
const start= document.getElementById('start');
const stop= document.getElementById('stop');

start.addEventListener("click", () => {
  ball.style.animationPlayState = "running";
});

stop.addEventListener("click", () => {
  ball.style.animationPlayState = "paused";
});