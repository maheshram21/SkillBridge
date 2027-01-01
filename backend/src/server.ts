import express from 'express';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import authRouter, { initAuth } from './routes/auth';
import dataRouter, { initData } from './routes/data';

const backendRoot = process.cwd();
const frontendRoot = path.resolve(backendRoot, '../frontend');
dotenv.config({ path: path.join(backendRoot, '.env') });
const app = express();
const port = Number(process.env.PORT || 3000);
const production = process.env.NODE_ENV === 'production';
const host = process.env.HOST || (production ? '0.0.0.0' : '127.0.0.1');
app.disable('x-powered-by');
app.use((req, res, next) => {
  res.set('X-Content-Type-Options', 'nosniff');
  res.set('X-Frame-Options', 'DENY');
  res.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  if (!production && !process.env.APP_ORIGIN && !['localhost', '127.0.0.1', '[::1]', '::1'].includes(req.hostname)) {
    return res.status(403).json({ message: 'This local site must be accessed through localhost.' });
  }
  if (production) {
    res.set('Content-Security-Policy', "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'");
  }
  next();
});
app.use('/api', (req, res, next) => {
  res.set('Cache-Control', 'no-store');
  res.set('X-Content-Type-Options', 'nosniff');
  if (!['GET','HEAD','OPTIONS'].includes(req.method)) {
    const expected = process.env.APP_ORIGIN || `${req.protocol}://${req.get('host')}`;
    if (req.get('origin') && req.get('origin') !== expected) return res.status(403).json({ message: 'Cross-origin requests are blocked.' });
    if (req.get('sec-fetch-site') === 'cross-site') return res.status(403).json({ message: 'Cross-site requests are blocked.' });
    if (!req.is('application/json')) return res.status(415).json({ message: 'JSON request required.' });
  }
  next();
});
app.use('/api', express.json({ limit: '64kb', strict: true }), (req, res, next) => {
  if (req.body !== undefined && (!req.body || typeof req.body !== 'object' || Array.isArray(req.body))) {
    return res.status(400).json({ message: 'Send a JSON object.' });
  }
  next();
});
app.use('/api/auth', authRouter);
app.use('/api/data', dataRouter);
app.get('/api/health', (_req,res) => res.status(mongoose.connection.readyState === 1 ? 200 : 503).json({ status: mongoose.connection.readyState === 1 ? 'ok' : 'unavailable' }));
app.use('/api', (_req,res) => res.status(404).json({ message: 'API endpoint not found.' }));
app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('API error:', err.name);
  const status = [400, 413, 415].includes(err.status) ? err.status : 500;
  res.status(status).json({ message: status === 413 ? 'The request is too large.' : status === 500 ? 'Unable to complete the request.' : 'Invalid request.' });
});
async function start() {
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI must be configured.');
  await mongoose.connect(process.env.MONGODB_URI);
  await initAuth();
  await initData();
  if (!production) {
    const { createFrontendServer } = await import(pathToFileURL(path.join(frontendRoot, 'dev-server.mjs')).href);
    const vite = await createFrontendServer();
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(frontendRoot, 'dist')));
    app.get('*', (_req,res) => res.sendFile(path.join(frontendRoot, 'dist', 'index.html')));
  }
  const server = app.listen(port, host, () => console.log(`SkillBridge running on http://localhost:${port}`));
  async function shutdown() {
    server.close();
    await mongoose.disconnect();
  }
  process.once('SIGINT', shutdown);
  process.once('SIGTERM', shutdown);
}
start().catch(error => { console.error('Startup failed:', error.name); process.exit(1); });



