const makeWaterBottle = () => ({ type: "water", form: "normal", mod: "none" });

let bottleStates = [makeWaterBottle(), makeWaterBottle(), makeWaterBottle()];
let activeIngredient = null;
let fuelPoints = 20; // 1 Blaze Powder = 20 brews
let isBrewing = false;
let draggedData = null;

function initGUI() {
  const invGrid = document.getElementById("inventory-grid");
  const hotbarGrid = document.getElementById("hotbar-grid");

  // 27 Inventory Slots
  for (let i = 0; i < 27; i++) {
    const col = i % 9;
    const row = Math.floor(i / 9);
    const slot = document.createElement("div");
    slot.className = "gui-slot";
    slot.style.left = `${24 + col * 54}px`;
    slot.style.top = `${252 + row * 54}px`;

    const item = INGREDIENTS[i];
    if (item) {
      slot.draggable = true;
      slot.innerHTML = `<img src="${item.img}" alt="${item.name}">`;
      slot.dataset.name = item.name;
      slot.dataset.desc = item.hint;

      slot.addEventListener("dragstart", e => {
        e.dataTransfer.setData("text/plain", item.id);
        e.dataTransfer.effectAllowed = "copy";
        draggedData = { type: "ingredient", id: item.id };
      });

      slot.addEventListener("click", () => {
        if (isBrewing) return;
        loadIngredientIntoStand(item);
      });
    }
    invGrid.appendChild(slot);
  }

  // 9 Hotbar Slots
  for (let i = 0; i < 9; i++) {
    const slot = document.createElement("div");
    slot.className = "gui-slot hotbar-slot";
    slot.style.left = `${24 + i * 54}px`;
    slot.style.top = "426px";

    slot.addEventListener("dblclick", () => {
    renderPotionInSlot(slot, null);});
    slot.addEventListener("dragover", e => {
      e.preventDefault();
      slot.classList.add("drag-over");
    });
    slot.addEventListener("dragleave", () => slot.classList.remove("drag-over"));
    slot.addEventListener("drop", e => {
      e.preventDefault();
      slot.classList.remove("drag-over");
      if (draggedData?.type === "bottle") {
        renderPotionInSlot(slot, bottleStates[draggedData.slotIndex]);
        bottleStates[draggedData.slotIndex] = null;
        renderStandBottles();
        draggedData = null;
      }
    });
    hotbarGrid.appendChild(slot);
  }

  setupStandDragDrop();
  setupTooltips();
  updateFuelUI();
  renderStandBottles();
}

function loadIngredientIntoStand(item) {
  const ingSlot = document.getElementById("ingredient-slot");
  activeIngredient = item.id;
  ingSlot.innerHTML = `<img src="${item.img}" alt="${item.name}">`;
  ingSlot.dataset.name = item.name;
  ingSlot.dataset.desc = item.hint;
  tryAutoBrew();
}

function setupStandDragDrop() {
  const ingSlot = document.getElementById("ingredient-slot");
  const fuelSlot = document.querySelector('.gui-slot[data-name="Blaze Powder"]');

  // Top Ingredient Drop Zone
  ingSlot.addEventListener("dragover", e => {
    e.preventDefault();
    if (!isBrewing) ingSlot.classList.add("drag-over");
  });
  ingSlot.addEventListener("dragleave", () => ingSlot.classList.remove("drag-over"));
  ingSlot.addEventListener("drop", e => {
    e.preventDefault();
    ingSlot.classList.remove("drag-over");
    if (isBrewing || draggedData?.type !== "ingredient") return;

    const item = INGREDIENTS.find(i => i.id === draggedData.id);
    if (item) loadIngredientIntoStand(item);
    draggedData = null;
  });

  ingSlot.addEventListener("click", () => {
    if (isBrewing || !activeIngredient) return;
    activeIngredient = null;
    ingSlot.innerHTML = "";
    delete ingSlot.dataset.name;
  });

  // Fuel Slot Drop Zone (Allows refilling Blaze Powder)
  if (fuelSlot) {
    fuelSlot.addEventListener("dragover", e => e.preventDefault());
    fuelSlot.addEventListener("drop", e => {
      e.preventDefault();
      if (draggedData?.id === "blaze_powder") {
        fuelPoints = 20;
        updateFuelUI();
        tryAutoBrew();
      }
    });
  }

  // Draggable Stand Bottles
  [0, 1, 2].forEach(idx => {
    const bSlot = document.getElementById(`bottle-${idx}`);
    bSlot.addEventListener("dragstart", e => {
      if (!bottleStates[idx] || isBrewing) {
        e.preventDefault();
        return;
      }
      e.dataTransfer.setData("text/plain", idx.toString());
      draggedData = { type: "bottle", slotIndex: idx };
    });
  });
}

function updateFuelUI() {
  const fuelBar = document.querySelector(".gui-fuel-bar");
  const fuelSlot = document.querySelector('.gui-slot[data-name="Blaze Powder"]');
  if (fuelBar) fuelBar.style.width = `${(fuelPoints / 20) * 54}px`;
  if (fuelSlot) fuelSlot.dataset.desc = `Fuel Charges: ${fuelPoints}/20 (Drop Blaze Powder to refill)`;
}

function tryAutoBrew() {
  if (!activeIngredient || isBrewing || fuelPoints <= 0) return;

  const canBrew = bottleStates.some(p => getBrewResult(p, activeIngredient) !== null);
  if (!canBrew) return;

  isBrewing = true;
  fuelPoints--;
  updateFuelUI();

  const arrow = document.getElementById("gui-arrow");
  const bubbles = document.getElementById("gui-bubbles");
  const ingSlot = document.getElementById("ingredient-slot");

  arrow.classList.remove("brewing");
  bubbles.classList.remove("brewing");
  void arrow.offsetWidth;
  void bubbles.offsetWidth;

  arrow.classList.add("brewing");
  bubbles.classList.add("brewing");

  setTimeout(() => {
    bottleStates = bottleStates.map(p => getBrewResult(p, activeIngredient) || p);

    activeIngredient = null;
    ingSlot.innerHTML = "";
    delete ingSlot.dataset.name;

    arrow.classList.remove("brewing");
    bubbles.classList.remove("brewing");

    renderStandBottles();
    isBrewing = false;
  }, 1500);
}

function renderPotionInSlot(slotEl, potionObj) {
  if (!potionObj) {
    slotEl.innerHTML = "";
    delete slotEl.dataset.name;
    delete slotEl.dataset.effect;
    return;
  }
  const info = formatPotionDisplay(potionObj);
  slotEl.innerHTML = `
    <div class="potion-wrap">
      <img src="assets/items/potions/${info.bottleSprite}.png" class="potion-glass" alt="${info.title}">
      <div class="potion-liquid" style="background-color: ${info.color};"></div>
    </div>
  `;
  slotEl.dataset.name = info.title;
  slotEl.dataset.effect = info.effect;
  slotEl.dataset.negative = info.isNegative ? "true" : "false";
}

function renderStandBottles() {
  [0, 1, 2].forEach(idx => {
    renderPotionInSlot(document.getElementById(`bottle-${idx}`), bottleStates[idx]);
  });
}

function resetBottles() {
  if (isBrewing) return;
  bottleStates = [makeWaterBottle(), makeWaterBottle(), makeWaterBottle()];
  renderStandBottles();
}

function setupTooltips() {
  const tooltip = document.getElementById("mc-tooltip");

  document.addEventListener("mousemove", e => {
    const slot = e.target.closest(".gui-slot");
    if (!slot || !slot.dataset.name) {
      tooltip.classList.add("hidden");
      return;
    }

    let html = `<div class="tt-title">${slot.dataset.name}</div>`;
    if (slot.dataset.effect) {
      const cls = slot.dataset.negative === "true" ? "tt-negative" : "tt-effect";
      html += `<div class="${cls}">${slot.dataset.effect}</div>`;
    }
    if (slot.dataset.desc) {
      html += `<div class="tt-hint">${slot.dataset.desc}</div>`;
    }

    tooltip.innerHTML = html;
    tooltip.classList.remove("hidden");
    tooltip.style.left = `${e.clientX + 16}px`;
    tooltip.style.top = `${e.clientY - 12}px`;
  });
}

initGUI();