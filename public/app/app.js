const meals = [
  { emoji: "🍣", name: "Salmon bowl", calories: 620, protein: "42g", carbs: "58g", sodium: "High" },
  { emoji: "🥗", name: "Power salad", calories: 410, protein: "28g", carbs: "36g", sodium: "Low" },
  { emoji: "🌯", name: "Chicken wrap", calories: 540, protein: "35g", carbs: "61g", sodium: "Med" },
  { emoji: "🍳", name: "Egg plate", calories: 470, protein: "31g", carbs: "22g", sodium: "Med" },
];

const countEl = document.querySelector("[data-count]");
const mealEmoji = document.querySelector("#meal-emoji");
const mealName = document.querySelector("#meal-name");
const calories = document.querySelector("#calories");
const protein = document.querySelector("#protein");
const carbs = document.querySelector("#carbs");
const sodium = document.querySelector("#sodium");

animateNumber(countEl, 0, Number(countEl.dataset.count), 1100);

let mealIndex = 0;
window.setInterval(() => {
  mealIndex = (mealIndex + 1) % meals.length;
  const meal = meals[mealIndex];

  mealEmoji.textContent = meal.emoji;
  mealEmoji.style.animation = "none";
  mealEmoji.offsetHeight;
  mealEmoji.style.animation = "";

  mealName.textContent = meal.name;
  animateNumber(calories, Number(calories.textContent) || 0, meal.calories, 650);
  protein.textContent = meal.protein;
  carbs.textContent = meal.carbs;
  sodium.textContent = meal.sodium;
}, 2600);

function animateNumber(element, start, end, duration) {
  const startTime = performance.now();

  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = Math.round(start + (end - start) * eased).toLocaleString();

    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  }

  requestAnimationFrame(tick);
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {});
  });
}
