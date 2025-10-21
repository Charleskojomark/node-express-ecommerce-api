// src/routes/cart.route.js
import { Router } from 'express';
import { authenticate } from '../middlewares/auth.middleware.js';
import {
  getCart,
  addItem,
  updateItem,
  removeItem,
  clearCart,
} from '../controllers/cart.controller.js';

const router = Router();
router.use(authenticate);

router.get('/', getCart);
router.post('/items', addItem); // body: { productId, quantity }
router.put('/items/:itemId', updateItem);
router.delete('/items/:itemId', removeItem);
router.delete('/', clearCart);

export default router;
