const { body, validationResult } = require('express-validator');

/**
 * Return validation errors as a 400 JSON response.
 */
function handleValidationErrors(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
    });
  }
  next();
}

/**
 * Validation rules for POST /api/book
 */
const bookingRules = [
  body('name').trim().notEmpty().withMessage('Name is required').escape(),
  body('email').trim().isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('phone').trim().notEmpty().withMessage('Phone is required').escape(),
  body('vehicleType').trim().notEmpty().withMessage('Vehicle type is required').escape(),
  body('serviceType').trim().notEmpty().withMessage('Service type is required').escape(),
  body('preferredDate').trim().notEmpty().withMessage('Preferred date is required').escape(),
  body('preferredTime').trim().notEmpty().withMessage('Preferred time is required').escape(),
  body('notes').optional().trim().escape(),
];

/**
 * Validation rules for POST /api/sell
 */
const sellRules = [
  body('name').trim().notEmpty().withMessage('Name is required').escape(),
  body('email').trim().isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('phone').trim().notEmpty().withMessage('Phone is required').escape(),
  body('brand').trim().notEmpty().withMessage('Tyre brand is required').escape(),
  body('rimSize').trim().notEmpty().withMessage('Rim size is required').escape(),
  body('mfgYear')
    .trim()
    .notEmpty()
    .withMessage('Manufacturing year is required')
    .isInt({ min: 1990, max: new Date().getFullYear() + 1 })
    .withMessage('Manufacturing year must be between 1990 and current year'),
  body('treadDepth').optional().trim().escape(),
  body('sidewallDamage').optional().trim().isIn(['yes', 'no']).withMessage('Must be yes or no'),
  body('tyreType').optional().trim().isIn(['tube', 'tubeless']).withMessage('Must be tube or tubeless'),
  body('notes').optional().trim().escape(),
];

module.exports = {
  handleValidationErrors,
  bookingRules,
  sellRules,
};
