"use strict";

const player1 = document.querySelector(".player1");
const total1 = document.querySelector(".total1");
const counter1 = document.querySelector(".counter1");
const roll1 = document.querySelector(".roll1");
const roll2 = document.querySelector(".roll2");
const player2 = document.querySelector(".player2");
const total2 = document.querySelector(".total2");
const counter2 = document.querySelector(".counter2");

const image = document.querySelector(".image");
const pass = document.querySelector(".pass");
const result = document.querySelector(".result");

document.querySelector(".pass").addEventListener("click", function () {
  roll1.style.display = roll1.style.display === "none" ? "block" : "none";
  roll2.style.display = roll2.style.display === "block" ? "none" : "block";
});

total1.textContent = counter1.textContent;

function disabledRoll1Button() {
  roll1.disabled = true;
}

function disabledRoll2Button() {
  roll2.disabled = true;
}

function disabledPassButton() {
  pass.disabled = true;
}

roll1.addEventListener("click", function () {
  const random = Math.trunc(Math.random() * 6) + 1;
  // Fixed: changed single '&' to conditional '&&'
  if (random > 1 && random < 7) {
    image.src = "img/dice" + random + ".jpg";
    counter1.textContent = Number(counter1.textContent) + random;
    total1.textContent = counter1.textContent;

    if (Number(total1.textContent) > 49) {
      result.textContent = `🥳, PLAYER 1 Wins`;
      document.body.style.backgroundColor = "orange";
      disabledRoll1Button();
      disabledPassButton();
    }
  } else {
    image.src = "img/dice" + random + ".jpg";
    counter1.textContent = "0";
    total1.textContent = 0;
    roll1.style.display = "none";
    roll2.style.display = "block";
  }
});

roll2.addEventListener("click", function () {
  const random = Math.trunc(Math.random() * 6) + 1;

  // Fixed: changed single '&' to conditional '&&'
  if (random > 1 && random <= 6) {
    image.src = "img/dice" + random + ".jpg";
    counter2.textContent = Number(counter2.textContent) + random;
    total2.textContent = counter2.textContent;
    if (Number(total2.textContent) > 49) {
      result.textContent = `🎉, PLAYER 2 Wins`;
      document.body.style.backgroundColor = "green";
      disabledRoll2Button();
      disabledPassButton();
    }
  } else {
    roll1.style.display = "block";
    roll2.style.display = "none";
    image.src = "img/dice" + random + ".jpg";
    counter2.textContent = "0";
    total2.textContent = 0;
  }
});

document.querySelector(".restart").addEventListener("click", function () {
  window.location.reload();
});
