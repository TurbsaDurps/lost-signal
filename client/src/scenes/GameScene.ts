import Phaser from 'phaser';
import { fade } from './MenuTransition';
import { playCue } from '../managers/AudioManager';

export class GameScene extends Phaser.Scene {
  constructor() { super('Game'); }
  create(data: { mode: 'play' | 'continue' }) {
    const panel = document.createElement('section');
    panel.className = 'placeholder';
    const title = document.createElement('h1');
    title.textContent = data.mode === 'continue' ? 'Continue game' : 'Lost Signal';
    const message = document.createElement('p');
    message.textContent = 'Gameplay is in development.';
    const back = document.createElement('button');
    back.className = 'text-button';
    back.textContent = 'Return to main menu';
    back.onclick = () => {
      if (panel.inert) return;
      playCue(this, 'transition');
      fade(this, panel, 'out', () => this.scene.start('MainMenu'));
    };
    panel.append(title, message, back);
    document.querySelector('#interface')!.append(panel);
    this.events.once('shutdown', () => panel.remove());
    fade(this, panel, 'in', () => back.focus());
  }
}
