export const DEFINITIONS = {
  items: {
    power: { name: 'Power', isRaw: true, basePrice: 2 },
    water: { name: 'Water', isRaw: true, basePrice: 1 },
    silicon: { name: 'Silicon', isRaw: true, basePrice: 8 },
    copper: { name: 'Copper', isRaw: true, basePrice: 5 },
    plastic: { name: 'Plastic', isRaw: false, basePrice: 10 },
    wires: { name: 'Wires', isRaw: false, basePrice: 15 },
    chips: { name: 'Microchips', isRaw: false, basePrice: 50 },
    cpu: { name: 'CPU', isRaw: false, basePrice: 150 }
  },

  recipes: [
    {
      id: 'plastic',
      name: 'Make Plastic',
      building: 'smelter',
      inputs: { power: 5 },
      output: { id: 'plastic', qty: 1 },
      duration: 2
    },
    {
      id: 'wires',
      name: 'Make Wires',
      building: 'smelter',
      inputs: { copper: 1, power: 2 },
      output: { id: 'wires', qty: 1 },
      duration: 3
    },
    {
      id: 'chips',
      name: 'Make Chips',
      building: 'fabricator',
      inputs: { silicon: 2, water: 2, power: 10 },
      output: { id: 'chips', qty: 1 },
      duration: 5
    },
    {
      id: 'cpu',
      name: 'Assemble CPU',
      building: 'assembler',
      inputs: { chips: 1, plastic: 1, wires: 2 },
      output: { id: 'cpu', qty: 1 },
      duration: 8
    }
  ],

  buildings: {
    smelter: { name: 'Smelter', cost: 1000, capacity: 5 },
    fabricator: { name: 'Fabricator', cost: 5000, capacity: 5 },
    assembler: { name: 'Assembler', cost: 10000, capacity: 5 }
  }
};