import { GameLogic } from './logic.js';
import { UI } from './ui.js';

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
      GameLogic.tick(this.state);
      this.render();
    }, 2000);
  }

  render() {
    UI.render(this.state, this.defs);
  }

  buy(id, amt) {
    const r = GameLogic.buyItem(this.state, id, amt);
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
}