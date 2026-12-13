// ---- State -------------------------------------------------------------
// The ingredients the user has typed in, and the ids of recipes we've
// already shown this round (so "Try another" doesn't repeat itself).
let myIngredients = [];
let shownIds = [];

// Favorites are saved in the browser's localStorage so they survive a
// page reload. localStorage only stores text, so we save a JSON list of ids.
const FAV_KEY = "cookTonight.favorites";
let favorites = loadFavorites();

function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(FAV_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch (e) {
    return []; // storage blocked or broken: just start empty
  }
}

function saveFavorites() {
  try { localStorage.setItem(FAV_KEY, JSON.stringify(favorites)); } catch (e) { /* ignore */ }
}

// Dietary settings, also kept in localStorage. Each key matches a tag
// in recipes.js, e.g. a recipe tagged "vegetarian" passes the vegetarian filter.
const SETTINGS_KEY = "cookTonight.settings";
let settings = loadSettings();

function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY));
    return { vegetarian: false, "dairy-free": false, "gluten-free": false, ...saved };
  } catch (e) {
    return { vegetarian: false, "dairy-free": false, "gluten-free": false };
  }
}

function saveSettings() {
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch (e) { /* ignore */ }
}

// ---- Page elements ------------------------------------------------------
const timeSelect = document.getElementById("time");
const ingredientForm = document.getElementById("ingredient-form");
const ingredientInput = document.getElementById("ingredient-input");
const chipList = document.getElementById("chips");
const pickButton = document.getElementById("pick");
const resultBox = document.getElementById("result");
const cookView = document.getElementById("cook-view");
const favsView = document.getElementById("favs-view");
const favsList = document.getElementById("favs-list");
const favsEmpty = document.getElementById("favs-empty");
const favDetail = document.getElementById("fav-detail");
const favCount = document.getElementById("fav-count");
const navCook = document.getElementById("nav-cook");
const navFavs = document.getElementById("nav-favs");
const optVegetarian = document.getElementById("opt-vegetarian");
const optDairyFree = document.getElementById("opt-dairy-free");
const optGlutenFree = document.getElementById("opt-gluten-free");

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
// Does a recipe work for one dietary setting? Usually that just means it has
// the matching tag. Gluten-free is the exception: a recipe also counts if it
// lists glutenSwaps, because one easy swap makes it gluten-free.
function fitsSetting(recipe, tag) {
  if (recipe.tags.includes(tag)) return true;
  return tag === "gluten-free" && recipe.glutenSwaps !== undefined;
}

// Returns the recipes that fit the time limit. Kept as its own function so
// later features (like filters) can add rules in one place.
function eligibleRecipes() {
  const maxMinutes = Number(timeSelect.value);
  // Which dietary options are switched on, e.g. ["vegetarian"]
  const required = Object.keys(settings).filter(key => settings[key]);
  return RECIPES.filter(r =>
    r.minutes <= maxMinutes &&
    required.every(tag => fitsSetting(r, tag))   // must fit every chosen setting
  );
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

// ---- Showing a recipe ----------------------------------------------------
// Builds the recipe card inside `box`. Used both for new suggestions and
// for opening a saved favorite. `showAgain` adds the "Try another" button.
function renderRecipe(box, recipe, note, showAgain) {
  const ingredientItems = recipe.ingredients.map(i => {
    const cls = myIngredients.length === 0 ? "" : (userHas(i) ? "have" : "missing");
    return `<li class="${cls}">${i}</li>`;
  }).join("");

  const stepItems = recipe.steps.map(s => `<li>${s}</li>`).join("");
  const isFav = favorites.includes(recipe.id);

  // Gluten-free swaps: only shown when the setting is on and the recipe has some.
  // Object.entries turns { "pasta": "gluten-free pasta" } into [["pasta", "gluten-free pasta"]].
  const swaps = settings["gluten-free"] && recipe.glutenSwaps ? Object.entries(recipe.glutenSwaps) : [];
  const swapItems = swaps.map(([from, to]) => `<li>Use <strong>${to}</strong> instead of ${from}</li>`).join("");
  const swapBox = swaps.length === 0 ? "" : `
    <div class="swap-box">
      <h3>🌾 Make it gluten-free</h3>
      <ul>${swapItems}</ul>
    </div>`;
  const badges = recipe.tags.map(t => `<span class="badge">${t}</span>`).join("")
    + (swaps.length ? `<span class="badge">gluten-free with swaps</span>` : "");

  box.classList.remove("hidden");
  box.innerHTML = `
    <h2>${recipe.name}</h2>
    <p class="meta">⏱ ${recipe.minutes} minutes${badges}</p>
    ${note ? `<p class="note">${note}</p>` : ""}
    <h3>Ingredients</h3>
    <ul class="ing-list">${ingredientItems}</ul>
    ${swapBox}
    <h3>Steps</h3>
    <ol class="steps">${stepItems}</ol>
    <div class="actions">
      ${showAgain ? `<button class="secondary again">🎲 Try another</button>` : ""}
      <button class="secondary save ${isFav ? "saved" : ""}">${isFav ? "❤️ Saved" : "♡ Save"}</button>
    </div>
  `;
  if (showAgain) box.querySelector(".again").addEventListener("click", showRecipe);
  box.querySelector(".save").addEventListener("click", () => {
    toggleFavorite(recipe.id);
    renderRecipe(box, recipe, note, showAgain); // redraw so the heart updates
  });
}

function showRecipe() {
  const { recipe, note } = pickRecipe();
  if (!recipe) {
    resultBox.classList.remove("hidden");
    resultBox.innerHTML = `<p class="note">No recipes fit that time and your dietary settings. Try giving yourself a little longer.</p>`;
    return;
  }
  renderRecipe(resultBox, recipe, note, true);
}

// ---- Favorites -----------------------------------------------------------
function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(f => f !== id);
  } else {
    favorites.push(id);
  }
  saveFavorites();
  updateFavCount();
}

function updateFavCount() {
  favCount.textContent = favorites.length;
}

function renderFavorites() {
  favsList.innerHTML = "";
  favDetail.classList.add("hidden");
  const saved = favorites.map(id => RECIPES.find(r => r.id === id)).filter(Boolean);
  favsEmpty.classList.toggle("hidden", saved.length > 0);

  saved.forEach(recipe => {
    const li = document.createElement("li");
    li.className = "fav-item";
    li.innerHTML = `
      <button class="open" type="button">${recipe.name} <span class="meta">· ${recipe.minutes} min</span></button>
      <button class="remove" type="button" aria-label="Remove ${recipe.name} from favorites">✕</button>
    `;
    li.querySelector(".open").addEventListener("click", () => renderRecipe(favDetail, recipe, "", false));
    li.querySelector(".remove").addEventListener("click", () => {
      toggleFavorite(recipe.id);
      renderFavorites();
    });
    favsList.appendChild(li);
  });
}

// Switch between the "Find a recipe" screen and the "Favorites" screen.
function showView(name) {
  const favs = name === "favs";
  cookView.classList.toggle("hidden", favs);
  favsView.classList.toggle("hidden", !favs);
  navCook.classList.toggle("active", !favs);
  navFavs.classList.toggle("active", favs);
  if (favs) renderFavorites();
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
navCook.addEventListener("click", () => showView("cook"));
navFavs.addEventListener("click", () => showView("favs"));
updateFavCount();

// Show the saved settings in the checkboxes, and save whenever they change.
optVegetarian.checked = settings.vegetarian;
optDairyFree.checked = settings["dairy-free"];
optVegetarian.addEventListener("change", () => {
  settings.vegetarian = optVegetarian.checked; saveSettings(); shownIds = [];
});
optDairyFree.addEventListener("change", () => {
  settings["dairy-free"] = optDairyFree.checked; saveSettings(); shownIds = [];
});
optGlutenFree.checked = settings["gluten-free"];
optGlutenFree.addEventListener("change", () => {
  settings["gluten-free"] = optGlutenFree.checked; saveSettings(); shownIds = [];
});
