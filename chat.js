const rates = [...document.querySelectorAll(".rate")];
const ratesGroup = document.querySelector(".rates");
const feedbackTitle = document.getElementById("feedbackTitle");
const input = document.getElementById("message");
const send = document.getElementById("send");
const thread = document.getElementById("thread");
const composer = document.getElementById("composer");

function setScore(score) {
  rates.forEach((rate) => {
    const selected = rate.dataset.score === String(score);
    rate.setAttribute("aria-checked", selected ? "true" : "false");
  });
  ratesGroup.classList.add("rates--picked");
  feedbackTitle.innerHTML =
    "Спасибо за обратную связь!<br>Нам важно ваше мнение";
  feedbackTitle.classList.add("feedback__title--thanks");
}

rates.forEach((rate) => {
  rate.addEventListener("click", () => setScore(rate.dataset.score));
  rate.addEventListener("keydown", (event) => {
    const index = rates.indexOf(rate);
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      rates[(index + 1) % rates.length].focus();
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      rates[(index - 1 + rates.length) % rates.length].focus();
    }
  });
});

document.getElementById("endChat").addEventListener("click", () => {
  if (!ratesGroup.classList.contains("rates--picked")) {
    feedbackTitle.textContent = "Разговор завершён. Можно поставить оценку.";
    feedbackTitle.classList.remove("feedback__title--thanks");
  }
});

document.getElementById("keepChat").addEventListener("click", () => {
  input.focus();
});

input.addEventListener("input", () => {
  send.disabled = input.value.trim().length === 0;
});

composer.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  const article = document.createElement("article");
  article.className = "msg msg--out";
  article.innerHTML = `<div class="bubble"><p></p></div><p class="meta"></p>`;
  article.querySelector("p").textContent = text;
  const now = new Date();
  article.querySelector(".meta").textContent =
    `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  thread.insertBefore(article, document.querySelector(".feedback"));
  input.value = "";
  send.disabled = true;
  thread.scrollTop = thread.scrollHeight;
});
