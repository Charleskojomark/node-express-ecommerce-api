// src/app.js
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import 'express-async-errors'; // handles async route errors automatically

import router from './routes/index.js'; // ✅ main route aggregator
import errorHandler from './middlewares/errorHandler.js'; // global error handler

const app = express();

// 🌍 Middleware setup
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// 🚦 Routes (prefix all with /api)
app.use('/api', router);

// 🧩 Health check route (optional quick route)
app.get('/', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'E-Commerce API running 🚀' });
});

// ⚠️ Global error handler
app.use(errorHandler);

export default app;
