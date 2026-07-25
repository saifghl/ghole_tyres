const config = require('../config');
const { buildWhatsAppUrl } = require('../utils/whatsapp');

/**
 * Handle service booking request.
 * POST /api/book
 */
function handleBooking(req, res) {
  const { name, email, phone, vehicleType, serviceType, preferredDate, preferredTime, notes } = req.body;

  const messageText =
    `*New Service Booking Request - Ghole Tyres* \n\n` +
    `*Name:* ${name || 'N/A'}\n` +
    `*Phone:* ${phone || 'N/A'}\n` +
    `*Email:* ${email || 'N/A'}\n` +
    `*Vehicle:* ${vehicleType || 'N/A'}\n` +
    `*Service Required:* ${serviceType || 'N/A'}\n` +
    `*Preferred Date:* ${preferredDate || 'N/A'}\n` +
    `*Preferred Time:* ${preferredTime || 'N/A'}\n` +
    `*Notes:* ${notes || 'None'}`;

  const whatsappUrl = buildWhatsAppUrl(config.targetWhatsAppNumber, messageText);

  res.status(200).json({
    success: true,
    message: 'Booking formatted successfully. Opening WhatsApp...',
    whatsappUrl,
    targetNumber: config.targetWhatsAppNumber,
  });
}

module.exports = { handleBooking };
