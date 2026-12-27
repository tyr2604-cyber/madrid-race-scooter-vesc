// Entry point: every feature is independent and does nothing if its markup is missing.
import { menu } from './features/menu.js';
import { viewer } from './features/viewer.js';
import { player } from './features/player.js';
import { launch } from './features/launch.js';
import { launchSim } from './features/launch-sim.js';
import { heat } from './features/heat.js';
import { strip } from './features/strip.js';
import { machines } from './features/machines.js';
import { words } from './features/words.js';

// old links used ?lang=de
if (new URLSearchParams(location.search).get('lang') === 'de' && document.documentElement.lang === 'en') {
  location.replace('de/' + location.hash);
}

[menu, viewer, player, launch, launchSim, heat, strip, machines, words].forEach((feature) => feature());
