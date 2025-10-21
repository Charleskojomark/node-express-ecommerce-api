// src/services/cart.service.js
import { prisma } from '../db/index.js';

/**
 * getOrCreateCart: ensure a cart exists for user
 */
export const getOrCreateCart = async (userId) => {
  let cart = await prisma.cart.findFirst({
    where: { userId },
    include: { items: { include: { product: true } } },
  });
  if (!cart) {
    cart = await prisma.cart.create({ data: { userId }, include: { items: true } });
  }
  return cart;
};

export const addItem = async (userId, productId, quantity) => {
  if (quantity <= 0) throw new Error('Quantity must be > 0');
  const cart = await getOrCreateCart(userId);
  // check if item exists
  const existing = await prisma.cartItem.findFirst({ where: { cartId: cart.id, productId } });
  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product) throw new Error('Product not found');

  if (existing) {
    const updated = await prisma.cartItem.update({
      where: { id: existing.id },
      data: { quantity: existing.quantity + quantity },
    });
    return await prisma.cart.findUnique({ where: { id: cart.id }, include: { items: { include: { product: true } } } });
  } else {
    await prisma.cartItem.create({
      data: {
        cartId: cart.id,
        productId,
        quantity,
        priceCents: product.priceCents,
      },
    });
    return await prisma.cart.findUnique({ where: { id: cart.id }, include: { items: { include: { product: true } } } });
  }
};

export const updateItem = async (userId, itemId, quantity) => {
  if (quantity <= 0) throw new Error('Quantity must be > 0');
  const item = await prisma.cartItem.findUnique({ where: { id: itemId }, include: { cart: true } });
  if (!item || item.cart.userId !== userId) throw new Error('Not found or unauthorized');

  await prisma.cartItem.update({ where: { id: itemId }, data: { quantity } });
  return prisma.cart.findUnique({ where: { id: item.cartId }, include: { items: { include: { product: true } } } });
};

export const removeItem = async (userId, itemId) => {
  const item = await prisma.cartItem.findUnique({ where: { id: itemId }, include: { cart: true } });
  if (!item || item.cart.userId !== userId) throw new Error('Not found or unauthorized');
  await prisma.cartItem.delete({ where: { id: itemId } });
};

export const clearCart = async (userId) => {
  const cart = await getOrCreateCart(userId);
  await prisma.cartItem.deleteMany({ where: { cartId: cart.id } });
};
