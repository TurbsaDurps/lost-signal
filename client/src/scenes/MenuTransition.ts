import Phaser from 'phaser';
import { menu } from '../config/menu';
import { SettingsManager } from '../managers/SettingsManager';

export function fade(scene: Phaser.Scene, ui: HTMLElement, direction: 'in' | 'out', done: () => void) {
  const entering = direction === 'in';
  const duration = SettingsManager.values.reducedMotion ? 1 : menu.fadeMs;
  ui.inert = true;
  const animation = ui.animate([{ opacity: entering ? 0 : 1 }, { opacity: entering ? 1 : 0 }], { duration, fill: 'both' });
  const camera = scene.cameras.main;
  camera.once(entering ? Phaser.Cameras.Scene2D.Events.FADE_IN_COMPLETE : Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, () => {
    ui.style.opacity = entering ? '1' : '0';
    animation.cancel();
    if (entering) ui.inert = false;
    done();
  });
  if (entering) camera.fadeIn(duration);
  else camera.fadeOut(duration);
}
