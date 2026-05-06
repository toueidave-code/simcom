export const createInitialState = () => ({
  cash: 10000,
  day: 1,
  inventory: { power: 100, water: 100, silicon: 10, copper: 10 },
  marketPrices: {},
  buildings: [{ type: 'smelter', id: Date.now() }],
  productionQueue: [],
  research: [],
  lastTick: Date.now()
});