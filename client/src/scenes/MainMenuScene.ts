import Phaser from 'phaser';
import { menu } from '../config/menu';
import type { MenuAction } from '../config/assets';
import { Starfield } from '../components/Starfield';
import { MenuSpaceship } from '../components/MenuSpaceship';
import { LogoStack } from '../components/LogoStack';
import { openOverlay } from '../components/Overlay';
import { SaveManager } from '../managers/SaveManager';
import { SettingsManager } from '../managers/SettingsManager';
import { playCue } from '../managers/AudioManager';
import { fade } from './MenuTransition';

export class MainMenuScene extends Phaser.Scene {
  private stars!: Starfield;
  private ship!: MenuSpaceship;
  private planet!: Phaser.GameObjects.Image;
  private stack!: LogoStack;
  private dialog?: HTMLDialogElement;
  private locked = true;
  private planetX = 0;
  private planetY = 0;
  private targetX = 0;
  private targetY = 0;
  private xOffset = 0;
  private yOffset = 0;
  private elapsed = 0;

  constructor() { super('MainMenu'); }

  create() {
    this.locked = true;
    this.elapsed = this.targetX = this.targetY = this.xOffset = this.yOffset = 0;
    this.stars = new Starfield(this);
    this.planet = this.add.image(0, 0, 'planet');
    this.ship = new MenuSpaceship(this);
    this.stack = new LogoStack(() => playCue(this, 'hover'), action => this.activate(action));
    this.stack.resume.disabled = !SaveManager.hasValidSave();
    document.querySelector('#interface')!.append(this.stack.element);
    const events = new AbortController();
    const screen = document.querySelector<HTMLElement>('#screen')!;
    screen.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      this.targetX = (2 * e.clientX / this.scale.width - 1) * menu.parallaxStrength;
      this.targetY = (2 * e.clientY / this.scale.height - 1) * menu.parallaxStrength;
    }, { signal: events.signal });
    const neutral = () => { this.targetX = this.targetY = 0; };
    screen.addEventListener('pointerleave', neutral, { signal: events.signal });
    window.addEventListener('blur', neutral, { signal: events.signal });
    window.addEventListener('storage', () => { this.stack.resume.disabled = !SaveManager.hasValidSave(); }, { signal: events.signal });
    this.layout();
    this.scale.on('resize', this.layout, this);
    this.events.once('shutdown', () => {
      events.abort();
      this.scale.off('resize', this.layout, this);
      this.stack.element.remove();
      this.dialog?.close();
    });
    fade(this, this.stack.element, 'in', () => { this.locked = false; });
  }

  private layout() {
    const { width, height } = this.scale;
    const portrait = width <= height * 0.9;
    const layout = portrait ? menu.portrait : menu.landscape;
    this.planetX = width * layout.planetX;
    this.planetY = height * layout.planetY;
    this.planet.setScale(Math.min(height * layout.planetSize, width * (portrait ? 0.75 : 0.65)) / this.planet.width);
    this.planet.setPosition(this.planetX, this.planetY);
    this.ship.layout(width * layout.shipX, height * layout.shipY, Math.min(width * layout.shipWidth, height * 0.46, 480));
    this.stars.resize(width, height);
  }

  private activate(action: MenuAction) {
    if (this.locked) return;
    playCue(this, 'click');
    if (action === 'settings' || action === 'about') {
      this.locked = true;
      this.dialog = openOverlay(action, () => {
        this.dialog = undefined;
        this.locked = false;
        if (this.scene.isActive()) playCue(this, 'click');
      });
    } else {
      if (action === 'continue' && !SaveManager.hasValidSave()) { this.stack.resume.disabled = true; return; }
      this.startGame(action);
    }
  }

  private startGame(mode: 'play' | 'continue') {
    this.locked = true;
    playCue(this, 'transition');
    // Insert the ship's departure sequence before starting the camera fade.
    fade(this, this.stack.element, 'out', () => this.scene.start('Game', { mode }));
  }

  update(_time: number, delta: number) {
    const still = SettingsManager.values.reducedMotion;
    const seconds = delta / 1000;
    if (!still) this.elapsed += seconds;
    const damping = 1 - Math.exp(-menu.damping * seconds);
    this.xOffset += ((still ? 0 : this.targetX) - this.xOffset) * damping;
    this.yOffset += ((still ? 0 : this.targetY) - this.yOffset) * damping;
    this.stars.update(this.xOffset, this.yOffset, this.elapsed);
    this.planet.setPosition(this.planetX + this.xOffset * menu.planetParallax, this.planetY + this.yOffset * menu.planetParallax);
    this.ship.idle(this.xOffset, this.yOffset, this.elapsed, damping, still);
  }
}
