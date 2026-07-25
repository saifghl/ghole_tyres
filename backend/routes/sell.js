const express = require('express');
const router = express.Router();
const { handleSell } = require('../controllers/sellController');
const { sellRules, handleValidationErrors } = require('../middleware/validators');

router.post('/', sellRules, handleValidationErrors, handleSell);

module.exports = router;
