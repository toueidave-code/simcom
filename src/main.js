import { createInitialState } from './state.js';
import { DEFINITIONS } from './definitions.js';
import { GameController } from './controller.js';

const state = createInitialState();
const game = new GameController(state, DEFINITIONS);

game.init();