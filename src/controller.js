import { GameLogic } from './logic.js';
import { UI } from './ui.js';
import { ResearchSystem } from './research.js';

export class GameController {
  constructor(state, defs) {
    this.state = state;
    this.defs = defs;
  }

  init() {
    GameLogic.init(this.state, this.defs);
    UI.bind(this);
    this.render();

    setInterval(() => {
      GameLogic.tick(this.state, this.defs);
      this.render();
    }, 2000);
  }

  render() {
    UI.render(this.state, this.defs);
  }

  buy(id) {
    const r = GameLogic.buyItem(this.state, id, 1);
    if (r.error) alert(r.error);
    this.render();
  }

  build(id) {
    const r = GameLogic.buyBuilding(this.state, this.defs, id);
    if (r.error) alert(r.error);
    this.render();
  }

  produce(id) {
    const r = GameLogic.startProduction(this.state, this.defs, id);
    if (r.error) alert(r.error);
    this.render();
  }

  research(id) {
    const r = ResearchSystem.unlock(this.state, this.defs, id);
    if (r.error) alert(r.error);
    this.render();
  }
}