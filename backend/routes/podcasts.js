const express = require('express');
const router = express.Router();
const Podcast = require('../models/podcast');
const multer = require('multer');
const path = require('path');

// Configure storage for audio uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '../public/podcasts'));
  },
  filename: function (req, file, cb) {
    // Prevent name collisions; you can customize this!
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage: storage });

// GET all podcasts
router.get('/', async (req, res) => {
  try {
    const podcasts = await Podcast.find({});
    res.json(podcasts);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch podcasts', error: err.message });
  }
});

// POST new podcast (with optional audio upload)
router.post('/', upload.single('audio'), async (req, res) => {
  try {
    const { title, description, category, imageUrl, date } = req.body;
    let audioUrl = '';

    // If an audio file is uploaded, determine its public URL
    if (req.file) {
      audioUrl = `/podcast-files/${req.file.filename}`;
    }

    const podcast = new Podcast({
      title,
      description,
      category,
      imageUrl,
      audioUrl,
      date: date || Date.now()
    });

    await podcast.save();
    res.status(201).json(podcast);
  } catch (err) {
    res.status(500).json({ message: 'Failed to add podcast', error: err.message });
  }
});

module.exports = router;
