export const OfflineSystem = {
  apply(state, defs, logic, elapsed) {
    const ticks = Math.min(Math.floor(elapsed / 2000), 300);

    for (let i = 0; i < ticks; i++) {
      logic.tick(state, defs);
    }

    return ticks;
  }
};