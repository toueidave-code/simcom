import { ResearchSystem } from './research.js';

export const GameLogic = {

  init(state, defs) {
    for (const id in defs.items) {
      if (defs.items[id].isRaw) {
        state.marketPrices[id] = defs.items[id].basePrice;
      }
    }
  },

  buyItem(state, id, amt) {
    const cost = state.marketPrices[id] * amt;
    if (state.cash < cost) return { error: 'No cash' };

    state.cash -= cost;
    state.inventory[id] = (state.inventory[id] || 0) + amt;
    return { success: true };
  },

  buyBuilding(state, defs, id) {
    const b = defs.buildings[id];
    if (state.cash < b.cost) return { error: 'No cash' };

    state.cash -= b.cost;
    state.buildings.push({ type: id, id: Date.now() });
    return { success: true };
  },

  startProduction(state, defs, recipeId) {
    const recipe = defs.recipes.find(r => r.id === recipeId);

    const count = state.buildings.filter(b => b.type === recipe.building).length;
    const cap = count * defs.buildings[recipe.building].capacity;

    const active = state.productionQueue.filter(j => j.recipe.building === recipe.building).length;
    if (active >= cap) return { error: 'Full capacity' };

    const efficiency = ResearchSystem.getBonus(state, defs, "efficiency");

    for (const i in recipe.inputs) {
      const needed = Math.ceil(recipe.inputs[i] * (1 - efficiency));
      if ((state.inventory[i] || 0) < needed) return { error: 'Missing resources' };
    }

    for (const i in recipe.inputs) {
      const needed = Math.ceil(recipe.inputs[i] * (1 - efficiency));
      state.inventory[i] -= needed;
    }

    state.productionQueue.push({ recipe, remaining: recipe.duration });
    return { success: true };
  },

  processProduction(state, defs) {
    const speed = ResearchSystem.getBonus(state, defs, "speed");

    state.productionQueue = state.productionQueue.filter(job => {
      job.remaining -= (1 + speed);

      if (job.remaining <= 0) {
        const out = job.recipe.output;
        state.inventory[out.id] = (state.inventory[out.id] || 0) + out.qty;
        return false;
      }

      return true;
    });
  },

  updateMarket(state) {
    for (const id in state.marketPrices) {
      const base = state.marketPrices[id];
      const inv = state.inventory[id] || 0;

      const demandFactor = Math.max(0.5, 2 - inv / 100);
      const change = (Math.random() - 0.5) * base * 0.1;

      state.marketPrices[id] =
        Math.max(1, Math.round((base + change) * demandFactor));
    }
  },

  tick(state, defs) {
    state.day++;
    this.updateMarket(state);
    this.processProduction(state, defs);
  }
};