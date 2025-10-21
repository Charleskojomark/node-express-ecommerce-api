import { prisma } from '../db/index.js';
import { hashPassword } from '../utils/bcrypt.js';

export const createUser = async ({ name, email, password, role = 'user' }) => {
  const hashed = await hashPassword(password);
  return prisma.user.create({
    data: { name, email, password: hashed, role },
    select: { id: true, name: true, email: true, role: true, createdAt: true },
  });
};

export const findByEmail = async (email) => prisma.user.findUnique({ where: { email } });

export const findById = async (id) => prisma.user.findUnique({ where: { id } });

export const saveRefreshToken = async ({ tokenString, userId, expiresAt }) =>
  prisma.refreshToken.create({
    data: { token: tokenString, userId, expiresAt },
  });

export const revokeRefreshToken = async (tokenString) =>
  prisma.refreshToken.updateMany({
    where: { token: tokenString, revoked: false },
    data: { revoked: true },
  });

export const findValidRefreshToken = async (tokenString) => {
  const now = new Date();
  return prisma.refreshToken.findFirst({
    where: {
      token: tokenString,
      revoked: false,
      expiresAt: { gt: now },
    },
  });
};
