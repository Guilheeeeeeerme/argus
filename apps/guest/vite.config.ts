import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const rootDir = path.resolve(__dirname);
const ui = path.resolve(rootDir, '../../packages/ui/src');

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: '@argus/design-system/tokens.css', replacement: path.join(ui, 'tokens.css') },
      { find: '@argus/design-system/global.css', replacement: path.join(ui, 'global.css') },
      { find: /^@argus\/design-system$/, replacement: path.join(ui, 'index.ts') },
    ],
  },
  server: { host: '127.0.0.1', strictPort: true, port: 8182 },
});
