const express = require('express');
const router = express.Router();
const { handleBooking } = require('../controllers/bookingController');
const { bookingRules, handleValidationErrors } = require('../middleware/validators');

router.post('/', bookingRules, handleValidationErrors, handleBooking);

module.exports = router;
