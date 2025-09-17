const express = require('express');
const { requirePermission } = require('../middleware/auth');

const router = express.Router();

// Mock AI processing endpoints
router.post('/process-protocol', async (req, res) => {
  res.json({ success: true, data: {}, message: 'AI processing endpoint - coming soon' });
});

module.exports = router;