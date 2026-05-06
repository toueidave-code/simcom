export const UI = {

  render(state, defs) {
    this.stats(state);
    this.market(state, defs);
    this.inventory(state, defs);
    this.factory(state, defs);
    this.research(state, defs);
  },

  stats(state) {
    document.getElementById('cash').textContent =
      `$${state.cash.toLocaleString()}`;
    document.getElementById('day').textContent = state.day;
  },

  market(state, defs) {
    const el = document.getElementById('market');
    el.innerHTML = '';

    for (const id in state.marketPrices) {
      const d = document.createElement('div');
      d.innerHTML = `
        ${defs.items[id].name} ($${state.marketPrices[id]})
        <button data-buy="${id}">Buy</button>
      `;
      el.appendChild(d);
    }
  },

  inventory(state, defs) {
    const el = document.getElementById('inventory');
    el.innerHTML = '';

    for (const id in state.inventory) {
      const d = document.createElement('div');
      d.textContent = `${defs.items[id].name}: ${state.inventory[id]}`;
      el.appendChild(d);
    }
  },

  factory(state, defs) {
    const el = document.getElementById('factory');
    el.innerHTML = '';

    for (const id in defs.buildings) {
      const div = document.createElement('div');

      div.innerHTML = `
        <b>${defs.buildings[id].name}</b>
        <button data-build="${id}">Build</button>
      `;

      defs.recipes
        .filter(r => r.building === id)
        .forEach(r => {
          const btn = document.createElement('button');
          btn.textContent = r.id;
          btn.dataset.prod = r.id;
          div.appendChild(btn);
        });

      el.appendChild(div);
    }

    state.productionQueue.forEach(j => {
      const p = document.createElement('div');
      p.className = "queue-item";
      p.textContent = `${j.recipe.id} (${Math.ceil(j.remaining)})`;
      el.appendChild(p);
    });
  },

  research(state, defs) {
    const el = document.getElementById('research');
    el.innerHTML = '';

    for (const id in defs.research) {
      const r = defs.research[id];

      const div = document.createElement('div');
      div.innerHTML = `
        ${r.name} ($${r.cost})
        <button data-research="${id}">Unlock</button>
      `;

      if (state.research.includes(id)) {
        div.style.opacity = 0.5;
      }

      el.appendChild(div);
    }
  },

  bind(ctrl) {
    document.body.addEventListener('click', e => {
      if (e.target.dataset.buy) ctrl.buy(e.target.dataset.buy);
      if (e.target.dataset.build) ctrl.build(e.target.dataset.build);
      if (e.target.dataset.prod) ctrl.produce(e.target.dataset.prod);
      if (e.target.dataset.research) ctrl.research(e.target.dataset.research);
    });
  }
};