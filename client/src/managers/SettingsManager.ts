import { read, record, store } from './storage';

export interface SettingsData {
  version: 1;
  master: number;
  music: number;
  effects: number;
  fullscreen: boolean;
  reducedMotion: boolean;
}

const key = 'lost-signal.settings';
const saved = read(key);
const defaults: SettingsData = {
  version: 1, master: 1, music: 0.7, effects: 0.8, fullscreen: false,
  reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
};
const values = { ...defaults };
if (record(saved) && saved.version === 1) {
  for (const field of ['master', 'music', 'effects'] as const) {
    const value = saved[field];
    if (typeof value === 'number' && value >= 0 && value <= 1) values[field] = value;
  }
  for (const field of ['fullscreen', 'reducedMotion'] as const) {
    if (typeof saved[field] === 'boolean') values[field] = saved[field];
  }
}
export const SettingsManager = {
  get values(): Readonly<SettingsData> { return values; },
  set<K extends Exclude<keyof SettingsData, 'version'>>(field: K, value: SettingsData[K]) {
    values[field] = value;
    store(key, values);
    document.documentElement.classList.toggle('still', values.reducedMotion);
  },
};
document.documentElement.classList.toggle('still', values.reducedMotion);
