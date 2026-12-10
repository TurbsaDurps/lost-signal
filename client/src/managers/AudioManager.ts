import type Phaser from 'phaser';
import type { AudioCue } from '../config/assets';
import { SettingsManager } from './SettingsManager';

export function playCue(scene: Phaser.Scene, cue: AudioCue) {
  if (!scene.cache.audio.exists(cue)) return;
  const { master, music, effects } = SettingsManager.values;
  scene.sound.play(cue, { volume: master * (cue === 'music' ? music : effects), loop: cue === 'music' || cue === 'ambient' });
}
