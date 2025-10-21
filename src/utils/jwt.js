import jwt from 'jsonwebtoken';
import { config } from '../config/index.js';

const { jwt: jwtConfig } = config;

// Ensure secrets exist
if (!jwtConfig.secret) throw new Error('JWT_SECRET missing in environment variables');
if (!jwtConfig.refreshSecret) throw new Error('JWT_REFRESH_SECRET missing in environment variables');

// Normalize TTL for JWT
const normalizeTTL = (ttl) => {
  if (typeof ttl === 'number' && ttl > 0) return ttl; // seconds
  if (typeof ttl === 'string') {
    const trimmed = ttl.trim();
    if (/^\d+$/.test(trimmed)) return parseInt(trimmed, 10); // "3600" -> 3600
    if (/^\d+[smhd]$/.test(trimmed)) return trimmed;         // "1h", "7d"
  }
  throw new Error('Invalid TTL value for JWT');
};

// Access token
export const signAccessToken = (payload) => {
  return jwt.sign(payload, jwtConfig.secret, {
    expiresIn: normalizeTTL(jwtConfig.accessTtl),
  });
};

export const verifyAccessToken = (token) => {
  return jwt.verify(token, jwtConfig.secret);
};

// Refresh token
export const signRefreshToken = (payload) => {
  return jwt.sign(payload, jwtConfig.refreshSecret, {
    expiresIn: normalizeTTL(jwtConfig.refreshTtlSeconds),
  });
};

export const verifyRefreshToken = (token) => {
  return jwt.verify(token, jwtConfig.refreshSecret);
};
