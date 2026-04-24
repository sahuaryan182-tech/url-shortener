const express = require('express');
const router = express.Router();
const {
  shortenUrl,
  getAllUrls,
  getUrlStats,
  deleteUrl,
} = require('../controllers/urlController');

// POST /api/url/shorten  → create short URL
router.post('/shorten', shortenUrl);

// GET /api/url/all  → get all URLs
router.get('/all', getAllUrls);

// GET /api/url/stats/:shortCode  → get stats
router.get('/stats/:shortCode', getUrlStats);

// DELETE /api/url/:shortCode  → delete URL
router.delete('/:shortCode', deleteUrl);

module.exports = router;
