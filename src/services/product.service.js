// src/services/product.service.js
import { prisma } from '../db/index.js';

export const list = async ({ page = 1, limit = 10, q }) => {
  const skip = (page - 1) * limit;
  const where = q
    ? { OR: [{ title: { contains: q, mode: 'insensitive' } }, { description: { contains: q, mode: 'insensitive' } }] }
    : {};
  const [items, total] = await Promise.all([
    prisma.product.findMany({ where, skip, take: limit, orderBy: { createdAt: 'desc' } }),
    prisma.product.count({ where }),
  ]);
  return { items, total, page, limit };
};

export const findById = async (id) => prisma.product.findUnique({ where: { id } });

export const create = async (data) => {
  return prisma.product.create({
    data: {
      title: data.title,
      description: data.description || null,
      priceCents: data.priceCents,
      sku: data.sku || null,
      inventory: data.inventory || 0,
    },
  });
};

export const update = async (id, data) => {
  return prisma.product.update({
    where: { id },
    data: {
      title: data.title,
      description: data.description,
      priceCents: data.priceCents,
      sku: data.sku,
      inventory: data.inventory,
    },
  });
};

export const remove = async (id) => prisma.product.delete({ where: { id } });
