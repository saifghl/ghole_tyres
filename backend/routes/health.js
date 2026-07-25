const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({ status: 'healthy', message: 'Ghole Tyres Backend is running' });
});

module.exports = router;
