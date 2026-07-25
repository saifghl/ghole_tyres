const config = require('../config');

/**
 * Centralized error handler middleware.
 * Catches all errors passed via next(err) and returns consistent JSON.
 */
function errorHandler(err, req, res, _next) {
  const statusCode = err.statusCode || 500;
  const message = config.isProduction
    ? 'Internal server error'
    : err.message || 'Internal server error';

  // Log full error in all environments
  console.error(`[${new Date().toISOString()}] Error:`, err.message);

  res.status(statusCode).json({
    success: false,
    message,
  });
}

module.exports = errorHandler;
