const express = require('express');
const router = express.Router();
const Podcast = require('../models/podcast');
const multer = require('multer');
const path = require('path');

// Configure multer for audio uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '../public/podcasts'));
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage: storage });

// @route GET /api/podcasts
router.get('/', async (req, res) => {
  const podcasts = await Podcast.find({});
  res.json(podcasts);
});

// @route POST /api/podcasts
// Handles metadata+audio file upload
router.post('/', upload.single('audio'), async (req, res) => {
  const { title, description, category, imageUrl, date } = req.body;
  const audioFile = req.file ? `/podcast-files/${req.file.filename}` : '';
  const podcast = new Podcast({
    title,
    description,
    category,
    imageUrl,
    audioUrl: audioFile,
    date
  });
  await podcast.save();
  res.json(podcast);
});

module.exports = router;
