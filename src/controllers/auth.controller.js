import {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} from '../utils/jwt.js';
import { comparePassword } from '../utils/bcrypt.js';
import {
  createUser,
  findByEmail,
  findById,
  saveRefreshToken,
  revokeRefreshToken,
  findValidRefreshToken,
} from '../services/user.service.js';
import { config } from '../config/index.js';

const { jwt: jwtConfig } = config;

const safeUser = (u) => ({ id: u.id, name: u.name, email: u.email, role: u.role });
const addSeconds = (date, s) => new Date(date.getTime() + s * 1000);

export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body || {};
    if (!name || !email || !password)
      return res.status(400).json({ error: 'name, email and password required' });

    const existing = await findByEmail(email);
    if (existing) return res.status(409).json({ error: 'Email already registered' });

    const user = await createUser({ name, email, password });
    const access = signAccessToken({ sub: user.id, email: user.email, role: user.role });
    const refresh = signRefreshToken({ sub: user.id });

    const expiresAt = addSeconds(new Date(), jwtConfig.refreshTokenTTLSeconds);
    await saveRefreshToken({ tokenString: refresh, userId: user.id, expiresAt });

    res.status(201).json({ user: safeUser(user), accessToken: access, refreshToken: refresh });
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password)
      return res.status(400).json({ error: 'email and password required' });

    const user = await findByEmail(email);
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const ok = await comparePassword(password, user.password);
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

    const access = signAccessToken({ sub: user.id, email: user.email, role: user.role });
    const refresh = signRefreshToken({ sub: user.id });
    const expiresAt = addSeconds(new Date(), jwtConfig.refreshTokenTTLSeconds);
    await saveRefreshToken({ tokenString: refresh, userId: user.id, expiresAt });

    res.json({ user: safeUser(user), accessToken: access, refreshToken: refresh });
  } catch (err) {
    next(err);
  }
};

export const refresh = async (req, res, next) => {
  try {
    const { refreshToken } = req.body || {};
    if (!refreshToken) return res.status(400).json({ error: 'refreshToken required' });

    let payload;
    try {
      payload = verifyRefreshToken(refreshToken);
    } catch {
      return res.status(401).json({ error: 'Invalid refresh token' });
    }

    const record = await findValidRefreshToken(refreshToken);
    if (!record) return res.status(401).json({ error: 'Token revoked or expired' });

    await revokeRefreshToken(refreshToken);

    const user = await findById(payload.sub);
    if (!user) return res.status(401).json({ error: 'User not found' });

    const newAccess = signAccessToken({ sub: user.id, email: user.email, role: user.role });
    const newRefresh = signRefreshToken({ sub: user.id });
    const expiresAt = addSeconds(new Date(), jwtConfig.refreshTokenTTLSeconds);
    await saveRefreshToken({ tokenString: newRefresh, userId: user.id, expiresAt });

    res.json({ accessToken: newAccess, refreshToken: newRefresh });
  } catch (err) {
    next(err);
  }
};

export const logout = async (req, res, next) => {
  try {
    const { refreshToken } = req.body || {};
    if (!refreshToken) return res.status(400).json({ error: 'refreshToken required' });

    await revokeRefreshToken(refreshToken);
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
};
