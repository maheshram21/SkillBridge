import { Router, Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import { randomBytes, createHash } from 'node:crypto';
import mongoose from 'mongoose';
import { User } from '../models/User';

export const authRouter = Router();
const cookieName = 'skillbridge_session';
const lifetime = 7 * 24 * 60 * 60 * 1000;
const cookieOptions = () => ({ httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax' as const, path: '/' });
const sessions = () => mongoose.connection.db!.collection('sessions');
const hash = (token: string) => createHash('sha256').update(token).digest('hex');
const readToken = (req: Request) => {
  const token = req.headers.cookie?.split(';').map(v => v.trim()).find(v => v.startsWith(cookieName + '='))?.slice(cookieName.length + 1);
  return token && /^[a-f0-9]{64}$/.test(token) ? token : undefined;
};
const publicUser = (user: any) => ({ id: String(user._id), name: user.name, email: user.email, role: user.role });
const limits = new Map<string, { count: number; expires: number }>();
function throttle(req: Request, res: Response, next: NextFunction) {
  const now = Date.now();
  for (const [key, value] of limits) if (value.expires < now) limits.delete(key);
  const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase().slice(0, 254) : '';
  const key = (req.ip || 'unknown') + (req.path === '/login' ? ':login:' + email : ':register');
  const limit = limits.get(key) || { count: 0, expires: now + 15 * 60_000 };
  if (limit.count >= 25) {
    res.set('Retry-After', String(Math.max(1, Math.ceil((limit.expires - now) / 1000))));
    return res.status(429).json({ message: 'Too many attempts. Please try again later.' });
  }
  limit.count++;
  limits.set(key, limit);
  res.locals.authLimitKey = key;
  next();
}
export const guard = (handler: (req: Request, res: Response, next: NextFunction) => Promise<any>) =>
  (req: Request, res: Response, next: NextFunction) => void handler(req, res, next).catch(next);

export const requireUser = guard(async (req, res, next) => {
  const token = readToken(req);
  const session = token && await sessions().findOne({ tokenHash: hash(token), expiresAt: { $gt: new Date() } });
  if (!session) return res.status(401).json({ message: 'Please sign in.' });
  const user = await User.findById(session.userId).select('name email role');
  if (!user) return res.status(401).json({ message: 'Please sign in.' });
  res.locals.user = publicUser(user);
  next();
});

const validAccount = (name: unknown, email: unknown, password: unknown): name is string =>
  typeof name === 'string' && Boolean(name.trim()) && name.length <= 100 && !/[\u0000-\u001f\u007f]/.test(name) &&
  typeof email === 'string' && email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) &&
  typeof password === 'string' && password.length >= 10 && Buffer.byteLength(password) <= 72;

async function createAccount(res: Response, name: string, email: string, password: string, role: 'student' | 'faculty' | 'industry') {
  try {
    const user = await User.create({ name: name.trim(), email: email.trim().toLowerCase(), passwordHash: await bcrypt.hash(password, 12), role });
    return res.status(201).json({ user: publicUser(user) });
  } catch (error: any) {
    if (error.code === 11000) return res.status(409).json({ message: 'An account already exists for this email.' });
    throw error;
  }
}

authRouter.post('/register', throttle, guard(async (req, res) => {
  const { name, email, password, role } = req.body || {};
  if (role !== 'student' && role !== 'faculty') {
    return res.status(400).json({ message: 'Public registration is available for students and faculty. Industry accounts require team approval.' });
  }
  if (!validAccount(name, email, password)) return res.status(400).json({ message: 'Enter a valid name, email and password of at least 10 characters (maximum 72 bytes).' });
  return createAccount(res, name, email, password, role);
}));

authRouter.post('/provision-industry', requireUser, guard(async (req, res) => {
  if (res.locals.user.role !== 'admin') return res.status(403).json({ message: 'Only a SkillBridge administrator can provision industry accounts.' });
  const { name, email, password } = req.body || {};
  if (!validAccount(name, email, password)) return res.status(400).json({ message: 'Enter a valid name, email and password of at least 10 characters (maximum 72 bytes).' });
  return createAccount(res, name, email, password, 'industry');
}));

const dummyHash = bcrypt.hashSync('invalid-account-password', 12);
authRouter.post('/login', throttle, guard(async (req, res) => {
  const { email, password } = req.body || {};
  if (typeof email !== 'string' || typeof password !== 'string' || email.length > 254 || Buffer.byteLength(password) > 72) {
    return res.status(400).json({ message: 'Enter your email and password.' });
  }
  const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+passwordHash');
  const matches = await bcrypt.compare(password, user?.passwordHash || dummyHash);
  if (!user || !matches) return res.status(401).json({ message: 'Invalid email or password.' });
  const old = readToken(req);
  if (old) await sessions().deleteOne({ tokenHash: hash(old) });
  const token = randomBytes(32).toString('hex');
  await sessions().insertOne({ tokenHash: hash(token), userId: user._id, expiresAt: new Date(Date.now() + lifetime) });
  limits.delete(res.locals.authLimitKey);
  res.cookie(cookieName, token, { ...cookieOptions(), maxAge: lifetime });
  res.clearCookie('skillbridge_token', cookieOptions());
  res.json({ user: publicUser(user) });
}));
authRouter.get('/me', requireUser, (_req,res) => res.json({ user: res.locals.user }));
authRouter.post('/logout', guard(async (req,res) => {
  const token = readToken(req);
  if (token) await sessions().deleteOne({ tokenHash: hash(token) });
  res.clearCookie(cookieName, cookieOptions());
  res.clearCookie('skillbridge_token', cookieOptions());
  res.json({ ok: true });
}));
export async function initAuth() {
  await User.init();
  await sessions().createIndex({ tokenHash: 1 }, { unique: true });
  await sessions().createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
}
export default authRouter;


