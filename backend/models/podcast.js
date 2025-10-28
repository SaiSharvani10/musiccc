const mongoose = require('mongoose');

const PodcastSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  imageUrl: String,        // Public URL or relative path (e.g., '/images/cover1.jpg')
  audioUrl: String,        // Public URL or relative path (e.g., '/podcast-files/audio1.mp3')
  category: String,
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Podcast', PodcastSchema);
