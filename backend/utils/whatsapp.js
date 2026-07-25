/**
 * Build a WhatsApp click-to-chat URL.
 * @param {string} phoneNumber - International phone number (no + prefix)
 * @param {string} text - Message text
 * @returns {string} WhatsApp URL
 */
function buildWhatsAppUrl(phoneNumber, text) {
  const encodedText = encodeURIComponent(text);
  return `https://wa.me/${phoneNumber}?text=${encodedText}`;
}

module.exports = { buildWhatsAppUrl };
