
// src/routes/index.js
import { Router } from 'express';

import healthRoute from './health.route.js';
import authRoute from './auth.route.js';
import productRoute from './product.route.js';
import cartRoute from './cart.route.js';
import orderRoute from './order.route.js';

const router = Router();

router.use('/health', healthRoute);
router.use('/auth', authRoute);
router.use('/products', productRoute);
router.use('/cart', cartRoute);
router.use('/orders', orderRoute);

export default router;
