// src/middlewares/errorHandler.js
export default (err, req, res, next) => {
  console.error('🔥 Error:', err.stack || err.message);

  const statusCode = err.status || 500;
  const message = err.message || 'Internal Server Error';

  res.status(statusCode).json({
    success: false,
    message,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
  });
};
