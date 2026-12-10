import { defineConfig } from 'vite';
import { version } from '../package.json';

export default defineConfig({ define: { __GAME_VERSION__: JSON.stringify(version) } });
