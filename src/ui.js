export const UI = {

  render(state, defs) {
    this.stats(state);
    this.market(state, defs);
    this.inventory(state, defs);
    this.factory(state, defs);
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
      const li = document.createElement('li');

      li.innerHTML = `
        ${defs.items[id].name} ($${state.marketPrices[id]})
        <button data-buy="${id}" data-amt="1">Buy 1</button>
      `;

      el.appendChild(li);
    }
  },

  inventory(state, defs) {
    const el = document.getElementById('inventory');
    el.innerHTML = '';

    for (const id in state.inventory) {
      const li = document.createElement('li');
      li.textContent =
        `${defs.items[id].name}: ${state.inventory[id]}`;
      el.appendChild(li);
    }
  },

  factory(state, defs) {
    const el = document.getElementById('factory');
    el.innerHTML = '';

    Object.keys(defs.buildings).forEach(id => {
      const b = defs.buildings[id];
      const div = document.createElement('div');

      div.innerHTML = `
        <h3>${b.name}</h3>
        <button data-build="${id}">Build ($${b.cost})</button>
      `;

      defs.recipes
        .filter(r => r.building === id)
        .forEach(r => {
          const btn = document.createElement('button');
          btn.textContent = r.name;
          btn.dataset.prod = r.id;
          div.appendChild(btn);
        });

      el.appendChild(div);
    });

    // queue display
    const q = document.createElement('div');
    q.innerHTML = '<h3>Queue</h3>';

    state.productionQueue.forEach(j => {
      const p = document.createElement('p');
      p.textContent = `${j.recipe.name} (${j.remaining})`;
      q.appendChild(p);
    });

    el.appendChild(q);
  },

  bind(controller) {
    document.body.addEventListener('click', e => {
      if (e.target.dataset.buy) {
        controller.buy(e.target.dataset.buy, +e.target.dataset.amt);
      }
      if (e.target.dataset.build) {
        controller.build(e.target.dataset.build);
      }
      if (e.target.dataset.prod) {
        controller.produce(e.target.dataset.prod);
      }
    });
  }
};