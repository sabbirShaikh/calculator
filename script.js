let btns = document.querySelectorAll(".btn-number");
let acBtn = document.getElementById("clearBtn");
let back = document.getElementById("backspaceBtn");
let display = document.getElementById("displayScreen");

btns.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (display.innerText == 0) {
      display.innerText = btn.value;
    } else {
      display.innerText += btn.value;
    }
  });
});

let result = document.getElementById("equalBtn");
result.addEventListener("click", () => {
  display.innerText = eval(display.innerText);
});

acBtn.addEventListener("click", () => {
  display.innerText = "";
});

back.addEventListener("click", () => {
  display.innerText = display.innerText.toString().slice(0, -1);
});
