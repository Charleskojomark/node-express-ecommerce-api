// src/controllers/cart.controller.js
import * as cartService from '../services/cart.service.js';

export const getCart = async (req, res, next) => {
  try {
    const cart = await cartService.getOrCreateCart(req.user.id);
    res.json(cart);
  } catch (err) {
    next(err);
  }
};

export const addItem = async (req, res, next) => {
  try {
    const { productId, quantity } = req.body;
    const updated = await cartService.addItem(req.user.id, productId, parseInt(quantity || 1, 10));
    res.status(201).json(updated);
  } catch (err) {
    next(err);
  }
};

export const updateItem = async (req, res, next) => {
  try {
    const itemId = req.params.itemId;
    const quantity = parseInt(req.body.quantity, 10);
    const updated = await cartService.updateItem(req.user.id, itemId, quantity);
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

export const removeItem = async (req, res, next) => {
  try {
    const itemId = req.params.itemId;
    await cartService.removeItem(req.user.id, itemId);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

export const clearCart = async (req, res, next) => {
  try {
    await cartService.clearCart(req.user.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};
