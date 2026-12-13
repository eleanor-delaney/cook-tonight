// Milestone 1: pick a random recipe that fits the time you have.
const timeSelect = document.getElementById("time");
const pickButton = document.getElementById("pick");
const resultBox = document.getElementById("result");

function eligibleRecipes() {
  const maxMinutes = Number(timeSelect.value);
  return RECIPES.filter(r => r.minutes <= maxMinutes);
}

function showRecipe() {
  const pool = eligibleRecipes();
  resultBox.classList.remove("hidden");
  if (pool.length === 0) {
    resultBox.innerHTML = `<p class="note">No recipes fit that time.</p>`;
    return;
  }
  const recipe = pool[Math.floor(Math.random() * pool.length)];
  resultBox.innerHTML = `<h2>${recipe.name}</h2><p class="meta">⏱ ${recipe.minutes} minutes</p>`;
}

pickButton.addEventListener("click", showRecipe);
