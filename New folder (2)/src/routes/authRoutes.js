import express from 'express';
import bcrypt from 'bcryptjs';
import { createUser, findUserByEmail, saveRefreshToken, findRefreshToken, revokeRefreshToken } from '../data/store.js';
import { signAccessToken, signRefreshToken, verifyRefreshToken, verifyAccessToken } from '../utils/jwt.js';

const router = express.Router();

router.post('/register', async (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'name, email, and password are required' });
  }

  if (await findUserByEmail(email)) {
    return res.status(409).json({ error: 'Email already exists' });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await createUser({ name, email, passwordHash });
  res.status(201).json({ id: user._id, name: user.name, email: user.email });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: 'email and password are required' });
  }

  const user = await findUserByEmail(email);
  if (!user) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  const passwordMatches = await bcrypt.compare(password, user.passwordHash);
  if (!passwordMatches) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  const token = signAccessToken({ sub: user._id, email: user.email });
  const refreshToken = signRefreshToken({ sub: user._id, email: user.email });
  saveRefreshToken(refreshToken, user._id);

  res.json({ token, refreshToken, user: { id: user._id, name: user.name, email: user.email } });
});

router.post('/refresh', (req, res) => {
  const { refreshToken } = req.body || {};
  if (!refreshToken) {
    return res.status(400).json({ error: 'refreshToken is required' });
  }

  const stored = findRefreshToken(refreshToken);
  if (!stored) {
    return res.status(401).json({ error: 'Invalid refresh token' });
  }

  try {
    const payload = verifyRefreshToken(refreshToken);
    const token = signAccessToken({ sub: payload.sub, email: payload.email });
    const newRefreshToken = signRefreshToken({ sub: payload.sub, email: payload.email });
    revokeRefreshToken(refreshToken);
    saveRefreshToken(newRefreshToken, payload.sub);
    return res.json({ token: token, refreshToken: newRefreshToken });
  } catch (error) {
    return res.status(401).json({ error: 'Expired or invalid refresh token' });
  }
});

router.get('/me', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing Authorization header' });
  }

  const token = authHeader.replace('Bearer ', '');
  try {
    const payload = verifyAccessToken(token);
    res.json({ id: payload.sub, email: payload.email });
  } catch (error) {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
});

export default router;
