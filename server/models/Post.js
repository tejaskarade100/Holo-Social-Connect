const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'HoloUser',
    required: true
  },
  content: {
    type: String,
    required: true,
    maxLength: 500
  },
  media: [{
    type: String, // URL to media files
    contentType: String // image/video
  }],
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'HoloUser'
  }],
  comments: [{
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'HoloUser',
      required: true
    },
    content: {
      type: String,
      required: true
    },
    likes: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'HoloUser'
    }],
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  reposts: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'HoloUser'
  }],
  tags: [String],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('HoloPost', postSchema); 