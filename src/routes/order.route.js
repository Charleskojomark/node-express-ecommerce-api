// src/routes/order.route.js
import { Router } from 'express';
import { authenticate } from '../middlewares/auth.middleware.js';
import { createOrder, listOrders, getOrder } from '../controllers/order.controller.js';

const router = Router();
router.use(authenticate);

router.post('/', createOrder);
router.get('/', listOrders);
router.get('/:id', getOrder);

export default router;
