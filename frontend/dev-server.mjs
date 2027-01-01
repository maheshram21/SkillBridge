import { createServer } from 'vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const frontendRoot = fileURLToPath(new URL('.', import.meta.url));

export function createFrontendServer() {
  return createServer({
    root: frontendRoot,
    configFile: path.join(frontendRoot, 'vite.config.ts'),
    server: { middlewareMode: true },
    appType: 'spa',
  });
}
