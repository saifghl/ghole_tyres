const config = require('./config');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

// Import routes
const healthRoutes = require('./routes/health');
const bookingRoutes = require('./routes/booking');
const sellRoutes = require('./routes/sell');

// Import middleware
const errorHandler = require('./middleware/errorHandler');
const notFound = require('./middleware/notFound');

const app = express();

// ─── Security middleware ───────────────────────────────────────
app.use(helmet());

// ─── CORS ──────────────────────────────────────────────────────
app.use(
  cors({
    origin: config.corsOrigins,
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'Accept'],
  })
);

// ─── Body parsing with size limits ─────────────────────────────
app.use(express.json({ limit: '10kb' }));

// ─── Rate limiting ─────────────────────────────────────────────
const apiLimiter = rateLimit({
  windowMs: config.rateLimitWindowMs,
  max: config.rateLimitMax,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests. Please try again later.',
  },
});
app.use('/api/', apiLimiter);

// ─── Routes ────────────────────────────────────────────────────
app.use('/api/health', healthRoutes);
app.use('/api/book', bookingRoutes);
app.use('/api/sell', sellRoutes);

// ─── Error handling ────────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

// ─── Start server ──────────────────────────────────────────────
app.listen(config.port, () => {
  console.log(`Server is running on port ${config.port} [${config.nodeEnv}]`);
});
