const path = require('path');

// Load .env file only if it exists (development)
require('dotenv').config();

// Required environment variables
const REQUIRED_VARS = ['PORT'];

// Validate required environment variables
const missing = REQUIRED_VARS.filter((key) => !process.env[key] && key !== 'PORT');
if (missing.length > 0) {
  console.error(`Missing required environment variables: ${missing.join(', ')}`);
  process.exit(1);
}

const config = {
  port: parseInt(process.env.PORT, 10) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  isProduction: process.env.NODE_ENV === 'production',

  // WhatsApp target number — set via env var, falls back to default
  targetWhatsAppNumber: process.env.TARGET_WHATSAPP_NUMBER || '918600802010',

  // CORS origins — comma-separated in env var
  corsOrigins: process.env.CORS_ORIGIN
    ? process.env.CORS_ORIGIN.split(',').map((s) => s.trim())
    : [
      'http://localhost:3000',
      'https://www.gholetyres.in',
      'https://gholetyres.in'
    ],

  // Rate limiting
  rateLimitWindowMs: 15 * 60 * 1000, // 15 minutes
  rateLimitMax: 100, // max requests per window
};

module.exports = config;
