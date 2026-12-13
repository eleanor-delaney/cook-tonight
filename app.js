// ---- State -------------------------------------------------------------
// The ingredients the user has typed in, and the ids of recipes we've
// already shown this round (so "Try another" doesn't repeat itself).
let myIngredients = [];
let shownIds = [];

// ---- Page elements ------------------------------------------------------
const timeSelect = document.getElementById("time");
const ingredientForm = document.getElementById("ingredient-form");
const ingredientInput = document.getElementById("ingredient-input");
const chipList = document.getElementById("chips");
const pickButton = document.getElementById("pick");
const resultBox = document.getElementById("result");

// ---- Ingredient helpers --------------------------------------------------
// Make "Eggs " and "egg" count as the same thing.
function normalize(word) {
  let w = word.trim().toLowerCase();
  if (w.endsWith("es") && w.length > 4 && !w.endsWith("ses")) w = w.slice(0, -1);
  if (w.endsWith("s") && w.length > 3) w = w.slice(0, -1);
  return w;
}

// Does the user have this recipe ingredient? "cheese" matches "cheese",
// and "tomato" matches "canned tomatoes".
function userHas(recipeIngredient) {
  const target = normalize(recipeIngredient);
  return myIngredients.some(mine => target.includes(mine) || mine.includes(target));
}

function addIngredients(text) {
  // Let people type several at once: "eggs, rice, cheese"
  text.split(",").map(normalize).filter(Boolean).forEach(item => {
    if (!myIngredients.includes(item)) myIngredients.push(item);
  });
  shownIds = []; // new ingredients = start a fresh round
  renderChips();
}

function removeIngredient(item) {
  myIngredients = myIngredients.filter(i => i !== item);
  shownIds = [];
  renderChips();
}

function renderChips() {
  chipList.innerHTML = "";
  myIngredients.forEach(item => {
    const li = document.createElement("li");
    li.className = "chip";
    li.textContent = item;
    const x = document.createElement("button");
    x.type = "button";
    x.textContent = "×";
    x.setAttribute("aria-label", "Remove " + item);
    x.addEventListener("click", () => removeIngredient(item));
    li.appendChild(x);
    chipList.appendChild(li);
  });
}

// ---- Choosing a recipe ---------------------------------------------------
// Returns the recipes that fit the time limit. Kept as its own function so
// later features (like filters) can add rules in one place.
function eligibleRecipes() {
  const maxMinutes = Number(timeSelect.value);
  return RECIPES.filter(r => r.minutes <= maxMinutes);
}

function missingCount(recipe) {
  return recipe.ingredients.filter(i => !userHas(i)).length;
}

function pickRecipe() {
  let pool = eligibleRecipes();
  if (pool.length === 0) return { recipe: null };

  // Skip recipes already shown this round; if we've seen them all, start over.
  let fresh = pool.filter(r => !shownIds.includes(r.id));
  if (fresh.length === 0) { shownIds = []; fresh = pool; }

  let note = "";
  if (myIngredients.length > 0) {
    // Keep only recipes that use at least one of your ingredients...
    const usesSome = fresh.filter(r => r.ingredients.some(userHas));
    if (usesSome.length > 0) {
      // ...then prefer the ones you're missing the fewest things for.
      const fewest = Math.min(...usesSome.map(missingCount));
      fresh = usesSome.filter(r => missingCount(r) === fewest);
    } else {
      note = "Nothing here uses those ingredients, so here's something that fits your time.";
    }
  }

  const recipe = fresh[Math.floor(Math.random() * fresh.length)];
  shownIds.push(recipe.id);
  return { recipe, note };
}

// ---- Showing the result --------------------------------------------------
function showRecipe() {
  const { recipe, note } = pickRecipe();
  resultBox.classList.remove("hidden");

  if (!recipe) {
    resultBox.innerHTML = `<p class="note">No recipes fit that time. Try giving yourself a little longer.</p>`;
    return;
  }

  const ingredientItems = recipe.ingredients.map(i => {
    const cls = myIngredients.length === 0 ? "" : (userHas(i) ? "have" : "missing");
    return `<li class="${cls}">${i}</li>`;
  }).join("");

  const stepItems = recipe.steps.map(s => `<li>${s}</li>`).join("");

  resultBox.innerHTML = `
    <h2>${recipe.name}</h2>
    <p class="meta">⏱ ${recipe.minutes} minutes</p>
    ${note ? `<p class="note">${note}</p>` : ""}
    <h3>Ingredients</h3>
    <ul class="ing-list">${ingredientItems}</ul>
    <h3>Steps</h3>
    <ol class="steps">${stepItems}</ol>
    <div class="actions">
      <button id="again" class="secondary">🎲 Try another</button>
    </div>
  `;
  document.getElementById("again").addEventListener("click", showRecipe);
}

// ---- Wire up events ------------------------------------------------------
ingredientForm.addEventListener("submit", event => {
  event.preventDefault(); // stop the page from reloading
  addIngredients(ingredientInput.value);
  ingredientInput.value = "";
  ingredientInput.focus();
});

timeSelect.addEventListener("change", () => { shownIds = []; });
pickButton.addEventListener("click", showRecipe);
