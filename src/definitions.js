export const DEFINITIONS = {
  items: {
    power: { name: 'Power', isRaw: true, basePrice: 2 },
    water: { name: 'Water', isRaw: true, basePrice: 1 },
    silicon: { name: 'Silicon', isRaw: true, basePrice: 8 },
    copper: { name: 'Copper', isRaw: true, basePrice: 5 },
    plastic: { name: 'Plastic', isRaw: false },
    wires: { name: 'Wires', isRaw: false },
    chips: { name: 'Chips', isRaw: false },
    cpu: { name: 'CPU', isRaw: false }
  },

  buildings: {
    smelter: { name: 'Smelter', cost: 1000, capacity: 3 },
    fabricator: { name: 'Fabricator', cost: 5000, capacity: 3 },
    assembler: { name: 'Assembler', cost: 10000, capacity: 3 }
  },

  recipes: [
    { id: 'plastic', building: 'smelter', inputs: { power: 5 }, output: { id: 'plastic', qty: 1 }, duration: 2 },
    { id: 'wires', building: 'smelter', inputs: { copper: 1, power: 2 }, output: { id: 'wires', qty: 1 }, duration: 3 },
    { id: 'chips', building: 'fabricator', inputs: { silicon: 2, water: 2, power: 10 }, output: { id: 'chips', qty: 1 }, duration: 5 },
    { id: 'cpu', building: 'assembler', inputs: { chips: 1, plastic: 1, wires: 2 }, output: { id: 'cpu', qty: 1 }, duration: 8 }
  ],

  research: {
    speed1: { name: "Faster Production I", cost: 5000, effect: { type: "speed", value: 0.25 } },
    efficiency1: { name: "Efficiency I", cost: 8000, effect: { type: "efficiency", value: 0.2 } }
  }
};