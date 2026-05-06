import { createInitialState } from './state.js';
import { DEFINITIONS } from './definitions.js';
import { GameController } from './controller.js';
import { SaveSystem } from './save.js';
import { OfflineSystem } from './offline.js';
import { GameLogic } from './logic.js';

const saved = SaveSystem.load();

let state = saved?.data || createInitialState();

if (saved) {
  const elapsed = Date.now() - saved.timestamp;
  OfflineSystem.apply(state, DEFINITIONS, GameLogic, elapsed);
}

const game = new GameController(state, DEFINITIONS);
game.init();

setInterval(() => SaveSystem.save(state), 5000);