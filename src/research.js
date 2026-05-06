export const ResearchSystem = {
  getBonus(state, defs, type) {
    return state.research
      .map(id => defs.research[id])
      .filter(r => r.effect.type === type)
      .reduce((sum, r) => sum + r.effect.value, 0);
  },

  unlock(state, defs, id) {
    const r = defs.research[id];

    if (state.research.includes(id)) return { error: "Already unlocked" };
    if (state.cash < r.cost) return { error: "Not enough cash" };

    state.cash -= r.cost;
    state.research.push(id);

    return { success: true };
  }
};