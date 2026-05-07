const ICONS = {
    power: '⚡',
    water: '💧',
    silicon: '🔷',
    copper: '🟠',
    plastic: '⬛',
    wires: '🧵',
    chips: '🟩',
    cpu: '🖥️',
};

export const UI = {

  render(state, defs) {
    this.stats(state);
    this.globalInventory(state, defs);
    this.market(state, defs);
    this.inventory(state, defs);
    this.factory(state, defs);
    this.productionQueue(state, defs);
    this.research(state, defs);
  },

  stats(state) {
    document.getElementById('cash').textContent = state.cash.toLocaleString();
    document.getElementById('day').textContent = state.day;
  },

  _createResourceItem(id, amount, defs) {
    return `
        <div class="resource-item" data-resource-id="${id}">
            <span class="resource-icon">${ICONS[id] || '❓'}</span>
            <div class="resource-details">
                <span class="resource-name">${defs.items[id].name}</span>
                <span class="resource-amount">${amount.toLocaleString()}</span>
            </div>
        </div>
    `;
  },

  globalInventory(state, defs) {
    const el = document.getElementById('global-inventory');
    el.innerHTML = '';
    for (const id in state.inventory) {
        if (state.inventory[id] > 0) {
            el.innerHTML += this._createResourceItem(id, state.inventory[id], defs);
        }
    }
  },

  market(state, defs) {
    const el = document.getElementById('market');
    el.innerHTML = '';

    for (const id in state.marketPrices) {
      const trendIcon = Math.random() > 0.5 ? '▲' : '▼';
      const trendClass = trendIcon === '▲' ? 'up' : 'down';
      el.innerHTML += `
        <div class="market-item">
            <div class="market-item-name">${ICONS[id] || '❓'} ${defs.items[id].name}</div>
            <div class="market-item-price">$${state.marketPrices[id].toLocaleString()}</div>
            <div class="price-trend ${trendClass}">${trendIcon}</div>
            <button data-buy="${id}">Buy</button>
        </div>
      `;
    }
  },

  inventory(state, defs) {
    const el = document.getElementById('inventory');
    el.innerHTML = '';
    if (Object.keys(state.inventory).length === 0) {
        el.innerHTML = `<p class="empty-state">No resources in inventory.</p>`;
        return;
    }
    for (const id in state.inventory) {
      el.innerHTML += `
        <div class="inventory-item">
            <span>${ICONS[id] || '❓'} ${defs.items[id].name}</span>
            <span>${state.inventory[id].toLocaleString()}</span>
        </div>
      `;
    }
  },

  factory(state, defs) {
    const el = document.getElementById('factory');
    el.innerHTML = '';

    for (const id in defs.buildings) {
      const buildingDef = defs.buildings[id];
      const isActive = state.productionQueue.some(job => job.recipe.building === id);
      let recipeButtons = '';
      defs.recipes
        .filter(r => r.building === id)
        .forEach(r => {
          recipeButtons += `<button data-prod="${r.id}">Produce ${r.id}</button>`;
        });

      el.innerHTML += `
        <div class="factory-item ${isActive ? 'active' : ''}" data-building-id="${id}">
            <div class="factory-header">
                <span class="factory-name">${buildingDef.name}</span>
                <button data-build="${id}">+ Build</button>
            </div>
            <div class="factory-recipes">${recipeButtons}</div>
        </div>
      `;
    }
  },

  productionQueue(state, defs) {
      const el = document.getElementById('production-queue');
      el.innerHTML = '';
      if (state.productionQueue.length === 0) {
          el.innerHTML = `<p class="empty-state">No active production.</p>`;
          return;
      }
      state.productionQueue.forEach(job => {
          const recipe = defs.recipes.find(r => r.id === job.recipe.id);
          const progress = 100 - (job.remaining / recipe.time) * 100;
          el.innerHTML += `
            <div class="queue-item">
                <div class="queue-item-header">
                    <span>${recipe.id}</span>
                    <span>${Math.ceil(job.remaining)}s</span>
                </div>
                <div class="progress-bar-container">
                    <div class="progress-bar" style="width: ${progress}%;"></div>
                </div>
            </div>
          `;
      });
  },

  research(state, defs) {
    const el = document.getElementById('research');
    el.innerHTML = '';

    for (const id in defs.research) {
      const r = defs.research[id];
      const isResearched = state.research.includes(id);
      el.innerHTML += `
        <div class="research-item ${isResearched ? 'researched' : ''}">
            <div class="research-name">${r.name}</div>
            <div class="research-cost">$${r.cost.toLocaleString()}</div>
            <button data-research="${id}" ${isResearched ? 'disabled' : ''}>
                ${isResearched ? 'Completed' : 'Unlock'}
            </button>
        </div>
      `;
    }
  },

  bind(ctrl) {
    document.body.addEventListener('click', e => {
      const target = e.target.closest('button');
      if (!target) return;
      if (target.dataset.buy) ctrl.buy(target.dataset.buy);
      if (target.dataset.build) ctrl.build(target.dataset.build);
      if (target.dataset.prod) ctrl.produce(target.dataset.prod);
      if (target.dataset.research) ctrl.research(target.dataset.research);
    });
  }
};