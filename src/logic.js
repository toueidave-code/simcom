export const GameLogic = {

  init(state, defs) {
    for (const id in defs.items) {
      if (defs.items[id].isRaw) {
        state.marketPrices[id] = defs.items[id].basePrice;
      }
    }
  },

  buyItem(state, itemId, amount) {
    const cost = state.marketPrices[itemId] * amount;
    if (state.cash < cost) return { error: 'Not enough cash' };

    state.cash -= cost;
    state.inventory[itemId] = (state.inventory[itemId] || 0) + amount;

    return { success: true };
  },

  buyBuilding(state, defs, id) {
    const b = defs.buildings[id];
    if (state.cash < b.cost) return { error: 'Not enough cash' };

    state.cash -= b.cost;
    state.buildings.push({ type: id, id: Date.now() });

    return { success: true };
  },

  startProduction(state, defs, recipeId) {
    const recipe = defs.recipes.find(r => r.id === recipeId);

    const buildingCount = state.buildings.filter(
      b => b.type === recipe.building
    ).length;

    const maxCapacity =
      buildingCount * defs.buildings[recipe.building].capacity;

    const activeJobs = state.productionQueue.filter(
      j => j.recipe.building === recipe.building
    ).length;

    if (activeJobs >= maxCapacity) {
      return { error: 'Queue full' };
    }

    for (const id in recipe.inputs) {
      if ((state.inventory[id] || 0) < recipe.inputs[id]) {
        return { error: 'Missing resources' };
      }
    }

    for (const id in recipe.inputs) {
      state.inventory[id] -= recipe.inputs[id];
    }

    state.productionQueue.push({
      recipe,
      remaining: recipe.duration
    });

    return { success: true };
  },

  processProduction(state) {
    state.productionQueue = state.productionQueue.filter(job => {
      job.remaining--;

      if (job.remaining <= 0) {
        const out = job.recipe.output;
        state.inventory[out.id] =
          (state.inventory[out.id] || 0) + out.qty;
        return false;
      }

      return true;
    });
  },

  updateMarket(state) {
    for (const id in state.marketPrices) {
      const p = state.marketPrices[id];
      state.marketPrices[id] =
        Math.max(1, Math.round(p + (Math.random() - 0.5) * p * 0.1));
    }
  },

  tick(state) {
    state.day++;
    this.updateMarket(state);
    this.processProduction(state);
  }
};