// Entry point. Every feature is independent and does nothing if its markup is missing.
import { menu } from './features/menu.js';
import { stage } from './features/stage.js';
import { launch } from './features/launch.js';
import { simulator } from './features/simulator.js';
import { configurator } from './features/configurator.js';
import { viewer } from './features/viewer.js';
import { player } from './features/player.js';

for (const feature of [menu, stage, player, launch, simulator, configurator, viewer]) feature();

const worker = document.querySelector('script[data-sw]')?.dataset.sw;
if (worker && 'serviceWorker' in navigator && location.protocol === 'https:') {
  addEventListener('load', () => navigator.serviceWorker.register(worker));
}
