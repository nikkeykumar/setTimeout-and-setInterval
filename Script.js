let btn = document.querySelector("button");
let percent = document.querySelector("#prcent");
let progress = document.querySelector("#bar");
let grow = 0;
btn.addEventListener("click", function () {
  let interval = setInterval(function () {
    grow++;
    percent.innerHTML = grow + "%";
    progress.style.width = grow + "%";
  }, 50);
  setTimeout(function () {
    clearInterval(interval);
    btn.innerHTML = "Downloaded";
    btn.style.opacity = 0.5;
  }, 5000);
});
