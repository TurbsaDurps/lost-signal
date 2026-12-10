import { read, record, store } from './storage';

export type SaveVersion = 1;
export interface SaveMetadata { savedAt: string }
export interface SaveData {
  version: SaveVersion;
  metadata: SaveMetadata;
  state: Record<string, unknown>;
}

const key = 'lost-signal.save';
export const SaveManager = {
  validate(data: unknown): data is SaveData {
    return record(data) && data.version === 1 && record(data.metadata)
      && typeof data.metadata.savedAt === 'string' && Number.isFinite(Date.parse(data.metadata.savedAt))
      && record(data.state);
  },
  load(): SaveData | null {
    const data = read(key);
    return this.validate(data) ? data : null;
  },
  hasValidSave(): boolean { return this.load() !== null; },
  write(data: SaveData): boolean { return this.validate(data) && store(key, data); },
  delete(): boolean {
    try { localStorage.removeItem(key); return true; }
    catch { return false; }
  },
};
