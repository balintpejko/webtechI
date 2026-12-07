const INGREDIENTS = [
  // Row 1: Base & Modifiers
  { id: "nether_wart", name: "Nether Wart", img: "assets/items/nether_wart.png", hint: "Base: Creates Awkward Potion" },
  { id: "redstone", name: "Redstone Dust", img: "assets/items/redstone.png", hint: "Modifier: Extends duration" },
  { id: "glowstone_dust", name: "Glowstone Dust", img: "assets/items/glowstone_dust.png", hint: "Modifier: Increases potency (II)" },
  { id: "gunpowder", name: "Gunpowder", img: "assets/items/gunpowder.png", hint: "Modifier: Converts to Splash Potion" },
  { id: "dragon_breath", name: "Dragon's Breath", img: "assets/items/dragon_breath.png", hint: "Modifier: Converts to Lingering Potion" },
  { id: "fermented_spider_eye", name: "Fermented Spider Eye", img: "assets/items/fermented_spider_eye.png", hint: "Corrupts potion effect" },
  { id: "blaze_powder", name: "Blaze Powder", img: "assets/items/blaze_powder.png", hint: "Effect: Strength / Stand Fuel" },

  // Row 2: Classic Effect Ingredients
  { id: "sugar", name: "Sugar", img: "assets/items/sugar.png", hint: "Effect: Swiftness" },
  { id: "rabbit_foot", name: "Rabbit's Foot", img: "assets/items/rabbit_foot.png", hint: "Effect: Leaping" },
  { id: "glistering_melon_slice", name: "Glistering Melon Slice", img: "assets/items/glistering_melon_slice.png", hint: "Effect: Healing" },
  { id: "spider_eye", name: "Spider Eye", img: "assets/items/spider_eye.png", hint: "Effect: Poison" },
  { id: "pufferfish", name: "Pufferfish", img: "assets/items/pufferfish.png", hint: "Effect: Water Breathing" },
  { id: "magma_cream", name: "Magma Cream", img: "assets/items/magma_cream.png", hint: "Effect: Fire Resistance" },
  { id: "golden_carrot", name: "Golden Carrot", img: "assets/items/golden_carrot.png", hint: "Effect: Night Vision" },
  { id: "ghast_tear", name: "Ghast Tear", img: "assets/items/ghast_tear.png", hint: "Effect: Regeneration" },
  { id: "turtle_helmet", name: "Turtle Shell", img: "assets/items/turtle_helmet.png", hint: "Effect: Turtle Master" },

  // Row 3: 1.13 & 1.21 Trial Chamber Ingredients
  { id: "phantom_membrane", name: "Phantom Membrane", img: "assets/items/phantom_membrane.png", hint: "Effect: Slow Falling" },
  { id: "breeze_rod", name: "Breeze Rod", img: "assets/items/breeze_rod.png", hint: "Effect: Wind Charging" },
  { id: "cobweb", name: "Cobweb", img: "assets/items/cobweb.png", hint: "Effect: Weaving" },
  { id: "slime_block", name: "Slime Block", img: "assets/items/slime_block.png", hint: "Effect: Oozing" },
  { id: "stone", name: "Stone", img: "assets/items/stone.png", hint: "Effect: Infestation" }
];

// All Potion Definitions (Base stats for Normal drinkable form)
const POTION_DEFS = {
  water: { name: "Water Bottle", color: "#385DC6", effectName: "No Effects", baseSec: 0, extSec: 0, enhSec: 0 },
  awkward: { name: "Awkward Potion", color: "#385DC6", effectName: "No Effects", baseSec: 0, extSec: 0, enhSec: 0 },
  mundane: { name: "Mundane Potion", color: "#385DC6", effectName: "No Effects", baseSec: 0, extSec: 0, enhSec: 0 },
  thick: { name: "Thick Potion", color: "#385DC6", effectName: "No Effects", baseSec: 0, extSec: 0, enhSec: 0 },

  swiftness: { name: "Potion of Swiftness", color: "#33EBFF", effectName: "Speed", baseSec: 180, extSec: 480, enhSec: 90 },
  slowness: { name: "Potion of Slowness", color: "#8BAFE0", effectName: "Slowness", baseSec: 90, extSec: 240, enhSec: 20, enhLevel: "IV", isNegative: true },
  leaping: { name: "Potion of Leaping", color: "#FDFF84", effectName: "Jump Boost", baseSec: 180, extSec: 480, enhSec: 90 },
  strength: { name: "Potion of Strength", color: "#FFC700", effectName: "Strength", baseSec: 180, extSec: 480, enhSec: 90 },
  healing: { name: "Potion of Healing", color: "#F82423", effectName: "Instant Health", instant: true, canEnhance: true },
  harming: { name: "Potion of Harming", color: "#A9656A", effectName: "Instant Damage", instant: true, canEnhance: true, isNegative: true },
  poison: { name: "Potion of Poison", color: "#87A363", effectName: "Poison", baseSec: 45, extSec: 90, enhSec: 21, isNegative: true },
  regeneration: { name: "Potion of Regeneration", color: "#CD5CAB", effectName: "Regeneration", baseSec: 45, extSec: 120, enhSec: 22 },
  fire_resistance: { name: "Potion of Fire Resistance", color: "#FF9900", effectName: "Fire Resistance", baseSec: 180, extSec: 480, enhSec: 0 },
  water_breathing: { name: "Potion of Water Breathing", color: "#98DAC0", effectName: "Water Breathing", baseSec: 180, extSec: 480, enhSec: 0 },
  night_vision: { name: "Potion of Night Vision", color: "#C2FF66", effectName: "Night Vision", baseSec: 180, extSec: 480, enhSec: 0 },
  invisibility: { name: "Potion of Invisibility", color: "#F6F6F6", effectName: "Invisibility", baseSec: 180, extSec: 480, enhSec: 0 },
  turtle_master: { name: "Potion of the Turtle Master", color: "#99453A", effectName: "Slowness IV / Resistance III", baseSec: 20, extSec: 40, enhSec: 20, enhEffect: "Slowness VI / Resistance IV" },
  slow_falling: { name: "Potion of Slow Falling", color: "#F3CFB9", effectName: "Slow Falling", baseSec: 90, extSec: 240, enhSec: 0 },
  weakness: { name: "Potion of Weakness", color: "#484D48", effectName: "Weakness", baseSec: 90, extSec: 240, enhSec: 0, isNegative: true },
  wind_charging: { name: "Potion of Wind Charging", color: "#BDC9FF", effectName: "Wind Charged", baseSec: 180, extSec: 0, enhSec: 0 },
  weaving: { name: "Potion of Weaving", color: "#78695A", effectName: "Weaving", baseSec: 180, extSec: 0, enhSec: 0 },
  oozing: { name: "Potion of Oozing", color: "#99FFA3", effectName: "Oozing", baseSec: 180, extSec: 0, enhSec: 0 },
  infestation: { name: "Potion of Infestation", color: "#8C9B8C", effectName: "Infested", baseSec: 180, extSec: 0, enhSec: 0 }
};

// Awkward Potion -> Primary Effect Mapping
const AWKWARD_RECIPES = {
  sugar: "swiftness",
  rabbit_foot: "leaping",
  blaze_powder: "strength",
  glistering_melon_slice: "healing",
  spider_eye: "poison",
  ghast_tear: "regeneration",
  magma_cream: "fire_resistance",
  pufferfish: "water_breathing",
  golden_carrot: "night_vision",
  turtle_helmet: "turtle_master",
  phantom_membrane: "slow_falling",
  breeze_rod: "wind_charging",
  cobweb: "weaving",
  slime_block: "oozing",
  stone: "infestation"
};

// Ingredients that turn a Water Bottle into a Mundane Potion
const MUNDANE_REAGENTS = new Set([
  "redstone", "sugar", "rabbit_foot", "blaze_powder", "glistering_melon_slice",
  "spider_eye", "ghast_tear", "magma_cream","breeze_rod", "cobweb", "slime_block", "stone"
]);

// Pure Function: Computes the exact resulting potion state (or null if invalid)
function getBrewResult(potion, ingredientId) {
  if (!potion) return null;

  // 1. Form Modifiers (Gunpowder -> Splash, Dragon's Breath -> Lingering)
  if (ingredientId === "gunpowder" && potion.form === "normal") {
    return { ...potion, form: "splash" };
  }
  if (ingredientId === "dragon_breath" && potion.form === "splash") {
    return { ...potion, form: "lingering" };
  }

  // 2. Water Bottle Transformations
  if (potion.type === "water") {
    if (ingredientId === "nether_wart") return { ...potion, type: "awkward" };
    if (ingredientId === "glowstone_dust") return { ...potion, type: "thick" };
    if (ingredientId === "fermented_spider_eye") return { ...potion, type: "weakness" };
    if (MUNDANE_REAGENTS.has(ingredientId)) return { ...potion, type: "mundane" };
    return null;
  }

  // 3. Awkward Potion Transformations
  if (potion.type === "awkward" && AWKWARD_RECIPES[ingredientId]) {
    return { ...potion, type: AWKWARD_RECIPES[ingredientId] };
  }

  const def = POTION_DEFS[potion.type];

  // 4. Redstone Duration Extension (Only on base un-modified potions with extSec > 0)
  if (ingredientId === "redstone" && potion.mod === "none" && def.extSec > 0) {
    return { ...potion, mod: "extended" };
  }

  // 5. Glowstone Potency Enhancement (Only on base un-modified potions with enhSec > 0 or canEnhance)
  if (ingredientId === "glowstone_dust" && potion.mod === "none" && (def.enhSec > 0 || def.canEnhance)) {
    return { ...potion, mod: "enhanced" };
  }

  // 6. Fermented Spider Eye Corruptions
  if (ingredientId === "fermented_spider_eye") {
    if (potion.type === "swiftness" || potion.type === "leaping") {
      if (potion.mod === "enhanced") return null;
      return { ...potion, type: "slowness", mod: potion.mod === "enhanced" ? "none" : potion.mod };
    }
    if (potion.type === "night_vision") {
      return { ...potion, type: "invisibility" };
    }
    if (potion.type === "healing") {
      return { ...potion, type: "harming" };
    }
    if (potion.type === "poison") {
      return { ...potion, type: "harming", mod: potion.mod === "extended" ? "none" : potion.mod };
    }
  }

  return null;
}

// Helper: Formats title, sprite, and exact Minecraft duration/level tooltip
function formatPotionDisplay(potion) {
  const def = POTION_DEFS[potion.type];

  // Format Prefix (Splash / Lingering)
  let title = def.name;
  let bottleSprite = "potion";
  if (potion.form === "splash") {
    title = potion.type === "water" ? "Splash Water Bottle" : `Splash ${def.name}`;
    bottleSprite = "splash_potion";
  } else if (potion.form === "lingering") {
    title = potion.type === "water" ? "Lingering Water Bottle" : `Lingering ${def.name}`;
    bottleSprite = "lingering_potion";
  }

  // Format Effect & Duration Line
  if (def.effectName === "No Effects") {
    return { title, bottleSprite, color: def.color, effect: def.effectName, isNegative: false };
  }

  if (def.instant) {
    const lvl = potion.mod === "enhanced" ? " II" : "";
    return { title, bottleSprite, color: def.color, effect: `${def.effectName}${lvl}`, isNegative: !!def.isNegative };
  }

  let sec = def.baseSec;
  let label = def.effectName;

  if (potion.mod === "extended") {
    sec = def.extSec;
  } else if (potion.mod === "enhanced") {
    sec = def.enhSec;
    if (def.enhEffect) {
      label = def.enhEffect;
    } else {
      label = `${def.effectName} ${def.enhLevel || "II"}`;
    }
  }

  // Lingering potions last 1/4 of normal duration
  if (potion.form === "lingering") {
    sec = Math.floor(sec / 4);
  }

  const mins = String(Math.floor(sec / 60)).padStart(2, "0");
  const secs = String(sec % 60).padStart(2, "0");

  return {
    title,
    bottleSprite,
    color: def.color,
    effect: `${label} (${mins}:${secs})`,
    isNegative: !!def.isNegative
  };
}