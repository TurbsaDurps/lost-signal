import Phaser from 'phaser';
import { artwork, audioFiles } from '../config/assets';
export class PreloadScene extends Phaser.Scene {
  constructor() { super('Preload'); }
  preload() {
    for (const [key, url] of Object.entries(artwork)) this.load.image(key, url);
    for (const [key, url] of Object.entries(audioFiles)) this.load.audio(key, url);
  }
  create() { this.scene.start('MainMenu'); }
}
