const config = require('../config');
const { buildWhatsAppUrl } = require('../utils/whatsapp');

/**
 * Handle tyre sell/valuation request.
 * POST /api/sell
 */
function handleSell(req, res) {
  const { name, email, phone, brand, rimSize, mfgYear, treadDepth, sidewallDamage, tyreType, notes } = req.body;

  const messageText =
    `*New Tyre Valuation Offer - Ghole Tyres* \n\n` +
    `*Seller Name:* ${name || 'N/A'}\n` +
    `*Phone:* ${phone || 'N/A'}\n` +
    `*Email:* ${email || 'N/A'}\n` +
    `*Tyre Brand:* ${brand || 'N/A'}\n` +
    `*Rim Size:* ${rimSize ? rimSize + '"' : 'N/A'}\n` +
    `*Mfg Year:* ${mfgYear || 'N/A'}\n` +
    `*Tread Depth:* ${treadDepth ? treadDepth + '%' : 'N/A'}\n` +
    `*Sidewall Damage:* ${sidewallDamage === 'yes' ? 'Yes' : 'No'}\n` +
    `*Tyre Type:* ${tyreType || 'N/A'}\n` +
    `*Notes:* ${notes || 'None'}`;

  const whatsappUrl = buildWhatsAppUrl(config.targetWhatsAppNumber, messageText);

  res.status(200).json({
    success: true,
    message: 'Valuation offer formatted successfully. Opening WhatsApp...',
    whatsappUrl,
    targetNumber: config.targetWhatsAppNumber,
  });
}

module.exports = { handleSell };
