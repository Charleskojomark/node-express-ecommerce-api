// src/services/order.service.js
import { prisma } from '../db/index.js';

/**
 * createOrderFromCart: convert cart -> order inside a transaction
 */
export const createOrderFromCart = async (userId) => {
  return prisma.$transaction(async (tx) => {
    const cart = await tx.cart.findFirst({ where: { userId }, include: { items: { include: { product: true } } } });
    if (!cart || cart.items.length === 0) throw new Error('Cart is empty');

    // calculate totals and create order
    let total = 0;
    for (const item of cart.items) {
      // check inventory
      if (item.quantity > item.product.inventory) {
        throw new Error(`Not enough inventory for product ${item.product.title}`);
      }
      total += item.quantity * item.priceCents;
    }

    const order = await tx.order.create({
      data: {
        userId,
        status: 'pending',
        totalCents: total,
      },
    });

    // create items and reduce inventory
    for (const item of cart.items) {
      await tx.orderItem.create({
        data: {
          orderId: order.id,
          productId: item.productId,
          quantity: item.quantity,
          priceCents: item.priceCents,
        },
      });
      await tx.product.update({
        where: { id: item.productId },
        data: { inventory: { decrement: item.quantity } },
      });
    }

    // clear cart
    await tx.cartItem.deleteMany({ where: { cartId: cart.id } });

    // return order with items
    const created = await tx.order.findUnique({
      where: { id: order.id },
      include: { items: { include: { product: true } } },
    });

    return created;
  });
};

export const listForUser = async (userId) =>
  prisma.order.findMany({ where: { userId }, orderBy: { createdAt: 'desc' }, include: { items: { include: { product: true } } } });

export const findByIdForUser = async (orderId, userId) =>
  prisma.order.findFirst({ where: { id: orderId, userId }, include: { items: { include: { product: true } } } });
