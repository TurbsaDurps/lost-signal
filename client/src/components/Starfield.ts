import Phaser from 'phaser';
import { menu } from '../config/menu';

interface Star {
  pixel: Phaser.GameObjects.Rectangle;
  x: number; y: number; alpha: number; phase: number; speed: number;
}

export class Starfield {
  private layers: { group: Phaser.GameObjects.Container; stars: Star[]; drift: number }[];
  private twinkling: Star[] = [];

  constructor(scene: Phaser.Scene) {
    const random = new Phaser.Math.RandomDataGenerator([menu.seed]);
    this.layers = menu.starLayers.map(({ count, alpha, drift }) => {
      const group = scene.add.container();
      const stars: Star[] = [];
      for (let i = 0; i < count; i++) {
        const size = random.frac() < 0.86 ? 1 : 2;
        const brightness = alpha * random.realInRange(0.5, 1);
        const pixel = scene.add.rectangle(0, 0, size, size, random.pick([0xaeb9c6, 0x8c9dac, 0xccd1ce]), brightness);
        group.add(pixel);
        const star = { pixel, x: random.frac(), y: random.frac(), alpha: brightness,
          phase: random.realInRange(0, 2 * Math.PI), speed: random.realInRange(0.42, 0.98) };
        stars.push(star);
        if (random.frac() < 0.13) this.twinkling.push(star);
      }
      return { group, stars, drift };
    });
  }

  resize(width: number, height: number) {
    for (const { stars } of this.layers) {
      for (const s of stars) s.pixel.setPosition(Math.round(s.x * (width + 20)) - 10, Math.round(s.y * (height + 20)) - 10);
    }
  }

  update(x: number, y: number, time: number) {
    for (const layer of this.layers) layer.group.setPosition(x * layer.drift, y * layer.drift);
    for (const s of this.twinkling) s.pixel.fillAlpha = s.alpha * (0.86 + 0.14 * Math.sin(time * s.speed + s.phase));
  }
}
