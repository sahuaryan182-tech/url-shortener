const Url = require('../models/urlModel');
const { nanoid } = require('nanoid');

// @desc    Shorten a URL
// @route   POST /api/url/shorten
const shortenUrl = async (req, res) => {
  const { originalUrl } = req.body;

  if (!originalUrl) {
    return res.status(400).json({ message: 'Please provide a URL' });
  }

  try {
    // Check if URL already exists
    let url = await Url.findOne({ originalUrl });
    if (url) {
      return res.status(200).json({
        message: 'URL already shortened',
        shortUrl: `${process.env.BASE_URL}/${url.shortCode}`,
        data: url,
      });
    }

    // Generate unique short code
    const shortCode = nanoid(6);

    url = await Url.create({ originalUrl, shortCode });

    res.status(201).json({
      message: 'URL shortened successfully',
      shortUrl: `${process.env.BASE_URL}/${url.shortCode}`,
      data: url,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc    Redirect to original URL
// @route   GET /:shortCode
const redirectUrl = async (req, res) => {
  const { shortCode } = req.params;

  try {
    const url = await Url.findOne({ shortCode });

    if (!url) {
      return res.status(404).json({ message: 'Short URL not found' });
    }

    // Increment click count
    url.clicks += 1;
    await url.save();

    res.redirect(url.originalUrl);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc    Get all URLs
// @route   GET /api/url/all
const getAllUrls = async (req, res) => {
  try {
    const urls = await Url.find().sort({ createdAt: -1 });
    res.status(200).json({ count: urls.length, data: urls });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc    Get URL stats
// @route   GET /api/url/stats/:shortCode
const getUrlStats = async (req, res) => {
  const { shortCode } = req.params;

  try {
    const url = await Url.findOne({ shortCode });

    if (!url) {
      return res.status(404).json({ message: 'Short URL not found' });
    }

    res.status(200).json({
      originalUrl: url.originalUrl,
      shortUrl: `${process.env.BASE_URL}/${url.shortCode}`,
      clicks: url.clicks,
      createdAt: url.createdAt,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc    Delete a URL
// @route   DELETE /api/url/:shortCode
const deleteUrl = async (req, res) => {
  const { shortCode } = req.params;

  try {
    const url = await Url.findOneAndDelete({ shortCode });

    if (!url) {
      return res.status(404).json({ message: 'Short URL not found' });
    }

    res.status(200).json({ message: 'URL deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = { shortenUrl, redirectUrl, getAllUrls, getUrlStats, deleteUrl };
