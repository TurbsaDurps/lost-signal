import type Phaser from 'phaser';
import { menu } from '../config/menu';

// Future ignition and departure controllers can take ownership of the sprite here.
export class MenuSpaceship {
  private sprite: Phaser.GameObjects.Image;
  private baseX = 0;
  private baseY = 0;
  private float = 0;

  constructor(scene: Phaser.Scene) { this.sprite = scene.add.image(0, 0, 'ship'); }

  layout(x: number, y: number, width: number) {
    this.baseX = x;
    this.baseY = y;
    this.sprite.setScale(width / this.sprite.width);
    this.sprite.setPosition(x, y + this.float);
  }

  idle(x: number, y: number, time: number, damping: number, still: boolean) {
    const target = still ? 0 : menu.floatHeight * Math.sin(time * 2 * Math.PI / menu.floatPeriod);
    this.float += (target - this.float) * damping;
    this.sprite.setPosition(this.baseX + x * menu.shipParallax, this.baseY + this.float + y * menu.shipParallax);
  }
}
