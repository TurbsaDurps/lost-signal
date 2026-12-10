import Phaser from 'phaser';
import { BootScene } from './scenes/BootScene';
import { PreloadScene } from './scenes/PreloadScene';
import { MainMenuScene } from './scenes/MainMenuScene';
import { GameScene } from './scenes/GameScene';
import { SettingsManager } from './managers/SettingsManager';
import './style.css';

// Browsers require a user gesture to restore a saved fullscreen preference.
if (SettingsManager.values.fullscreen && document.fullscreenEnabled) {
  const restore = new AbortController();
  const enter = () => {
    restore.abort();
    void document.documentElement.requestFullscreen().catch(() => {});
  };
  window.addEventListener('click', enter, { capture: true, signal: restore.signal });
  window.addEventListener('keydown', enter, { signal: restore.signal });
}
document.addEventListener('fullscreenchange', () => SettingsManager.set('fullscreen', !!document.fullscreenElement));

new Phaser.Game({
  type: Phaser.AUTO, parent: 'world', backgroundColor: '#06090e', banner: false,
  scale: { mode: Phaser.Scale.RESIZE, width: '100%', height: '100%' },
  render: { pixelArt: true, antialias: false, roundPixels: true },
  scene: [BootScene, PreloadScene, MainMenuScene, GameScene],
});
